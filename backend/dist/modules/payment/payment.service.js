"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const crypto = require("crypto");
const order_entity_1 = require("../../entities/order.entity");
const payment_transaction_entity_1 = require("../../entities/payment-transaction.entity");
let PaymentService = class PaymentService {
    constructor(orderRepository, transactionRepository, configService) {
        this.orderRepository = orderRepository;
        this.transactionRepository = transactionRepository;
        this.configService = configService;
    }
    async createVnpayPayment(userId, dto) {
        const order = await this.getOrderForPayment(userId, dto.orderId);
        const tmnCode = this.configService.get('VNPAY_TMN_CODE', 'DEMO_TMN');
        const secretKey = this.configService.get('VNPAY_HASH_SECRET', 'DEMO_SECRET');
        const vnpUrl = this.configService.get('VNPAY_URL', 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html');
        const returnUrl = this.configService.get('VNPAY_RETURN_URL', 'http://localhost:4200/payment/vnpay/result');
        const date = new Date();
        const createDate = this.formatDate(date);
        const orderId = this.formatDate(date, true);
        const amount = Math.round(Number(order.totalAmount) * 100);
        const params = {
            vnp_Version: '2.1.0',
            vnp_Command: 'pay',
            vnp_TmnCode: tmnCode,
            vnp_Locale: dto.language || 'vn',
            vnp_CurrCode: 'VND',
            vnp_TxnRef: `${order.orderCode}_${orderId}`,
            vnp_OrderInfo: `Thanh toan don hang ${order.orderCode}`,
            vnp_OrderType: 'other',
            vnp_Amount: amount.toString(),
            vnp_ReturnUrl: returnUrl,
            vnp_IpAddr: '127.0.0.1',
            vnp_CreateDate: createDate,
        };
        if (dto.bankCode) {
            params.vnp_BankCode = dto.bankCode;
        }
        const sortedParams = this.sortObject(params);
        const signData = new URLSearchParams(sortedParams).toString();
        const hmac = crypto.createHmac('sha512', secretKey);
        const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');
        sortedParams.vnp_SecureHash = signed;
        const paymentUrl = `${vnpUrl}?${new URLSearchParams(sortedParams).toString()}`;
        const transaction = this.transactionRepository.create({
            orderId: order.id,
            provider: payment_transaction_entity_1.PaymentProvider.VNPAY,
            amount: Number(order.totalAmount),
            status: payment_transaction_entity_1.TransactionStatus.PENDING,
            paymentUrl,
        });
        await this.transactionRepository.save(transaction);
        return {
            paymentUrl,
            transactionId: transaction.id,
            orderCode: order.orderCode,
        };
    }
    async handleVnpayReturn(query) {
        const secretKey = this.configService.get('VNPAY_HASH_SECRET', 'DEMO_SECRET');
        const secureHash = query.vnp_SecureHash;
        const verifyParams = { ...query };
        delete verifyParams.vnp_SecureHash;
        delete verifyParams.vnp_SecureHashType;
        const sortedParams = this.sortObject(verifyParams);
        const signData = new URLSearchParams(sortedParams).toString();
        const hmac = crypto.createHmac('sha512', secretKey);
        const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');
        const isValid = secureHash === signed;
        const responseCode = query.vnp_ResponseCode;
        const txnRef = query.vnp_TxnRef;
        const orderCode = txnRef.split('_')[0];
        const order = await this.orderRepository.findOne({
            where: { orderCode },
        });
        if (!order) {
            return { success: false, message: 'Đơn hàng không tồn tại' };
        }
        const transaction = await this.transactionRepository.findOne({
            where: { orderId: order.id, provider: payment_transaction_entity_1.PaymentProvider.VNPAY },
            order: { createdAt: 'DESC' },
        });
        if (transaction) {
            transaction.transactionId = query.vnp_TransactionNo;
            transaction.responseCode = responseCode;
            transaction.rawResponse = query;
            transaction.status = (isValid && responseCode === '00')
                ? payment_transaction_entity_1.TransactionStatus.SUCCESS
                : payment_transaction_entity_1.TransactionStatus.FAILED;
            await this.transactionRepository.save(transaction);
        }
        if (isValid && responseCode === '00') {
            order.paymentStatus = order_entity_1.PaymentStatus.PAID;
            order.paymentMethod = order_entity_1.PaymentMethod.VNPAY;
            order.transactionId = query.vnp_TransactionNo;
            order.paidAt = new Date();
            await this.orderRepository.save(order);
            return {
                success: true,
                message: 'Thanh toán thành công',
                orderCode: order.orderCode,
                amount: query.vnp_Amount ? Number(query.vnp_Amount) / 100 : 0,
            };
        }
        return {
            success: false,
            message: 'Thanh toán thất bại',
            responseCode,
            orderCode: order.orderCode,
        };
    }
    async handleVnpayIpn(query) {
        const result = await this.handleVnpayReturn(query);
        if (result.success) {
            return { RspCode: '00', Message: 'success' };
        }
        return { RspCode: '97', Message: 'Checksum failed' };
    }
    async createMomoPayment(userId, dto) {
        const order = await this.getOrderForPayment(userId, dto.orderId);
        const partnerCode = this.configService.get('MOMO_PARTNER_CODE', 'DEMO_PARTNER');
        const accessKey = this.configService.get('MOMO_ACCESS_KEY', 'DEMO_ACCESS');
        const secretKey = this.configService.get('MOMO_SECRET_KEY', 'DEMO_SECRET');
        const endpoint = this.configService.get('MOMO_ENDPOINT', 'https://test-payment.momo.vn/v2/gateway/api/create');
        const returnUrl = this.configService.get('MOMO_RETURN_URL', 'http://localhost:4200/payment/momo/result');
        const ipnUrl = this.configService.get('MOMO_IPN_URL', 'http://localhost:3000/api/payment/momo/ipn');
        const requestId = `${order.orderCode}_${Date.now()}`;
        const orderId = `${order.orderCode}_${Date.now()}`;
        const amount = Math.round(Number(order.totalAmount));
        const orderInfo = `Thanh toan don hang ${order.orderCode}`;
        const requestType = 'payWithMethod';
        const extraData = '';
        const rawSignature = `accessKey=${accessKey}&amount=${amount}&extraData=${extraData}&ipnUrl=${ipnUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${partnerCode}&redirectUrl=${returnUrl}&requestId=${requestId}&requestType=${requestType}`;
        const signature = crypto.createHmac('sha256', secretKey).update(rawSignature).digest('hex');
        const requestBody = {
            partnerCode,
            partnerName: 'Phone Shop',
            storeId: 'PhoneShopStore',
            requestId,
            amount,
            orderId,
            orderInfo,
            redirectUrl: returnUrl,
            ipnUrl,
            lang: 'vi',
            requestType,
            autoCapture: true,
            extraData,
            signature,
        };
        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody),
            });
            const momoResponse = await response.json();
            const transaction = this.transactionRepository.create({
                orderId: order.id,
                provider: payment_transaction_entity_1.PaymentProvider.MOMO,
                amount: Number(order.totalAmount),
                status: payment_transaction_entity_1.TransactionStatus.PENDING,
                paymentUrl: momoResponse.payUrl || '',
                rawResponse: momoResponse,
            });
            await this.transactionRepository.save(transaction);
            if (momoResponse.resultCode === 0) {
                return {
                    paymentUrl: momoResponse.payUrl,
                    transactionId: transaction.id,
                    orderCode: order.orderCode,
                };
            }
            throw new common_1.BadRequestException(`MoMo error: ${momoResponse.message || 'Unknown error'}`);
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException)
                throw error;
            throw new common_1.BadRequestException('Không thể kết nối tới MoMo. Vui lòng thử lại.');
        }
    }
    async handleMomoCallback(body) {
        const orderCode = body.orderId?.split('_')[0];
        const order = await this.orderRepository.findOne({
            where: { orderCode },
        });
        if (!order) {
            return { success: false, message: 'Đơn hàng không tồn tại' };
        }
        const transaction = await this.transactionRepository.findOne({
            where: { orderId: order.id, provider: payment_transaction_entity_1.PaymentProvider.MOMO },
            order: { createdAt: 'DESC' },
        });
        if (transaction) {
            transaction.transactionId = body.transId?.toString();
            transaction.responseCode = body.resultCode?.toString();
            transaction.responseMessage = body.message;
            transaction.rawResponse = body;
            transaction.status = body.resultCode === 0
                ? payment_transaction_entity_1.TransactionStatus.SUCCESS
                : payment_transaction_entity_1.TransactionStatus.FAILED;
            await this.transactionRepository.save(transaction);
        }
        if (body.resultCode === 0) {
            order.paymentStatus = order_entity_1.PaymentStatus.PAID;
            order.paymentMethod = order_entity_1.PaymentMethod.MOMO;
            order.transactionId = body.transId?.toString();
            order.paidAt = new Date();
            await this.orderRepository.save(order);
            return {
                success: true,
                message: 'Thanh toán thành công',
                orderCode: order.orderCode,
            };
        }
        return {
            success: false,
            message: body.message || 'Thanh toán thất bại',
            orderCode: order.orderCode,
        };
    }
    async handleMomoIpn(body) {
        return this.handleMomoCallback(body);
    }
    async getTransactionsByOrder(orderId) {
        return this.transactionRepository.find({
            where: { orderId },
            order: { createdAt: 'DESC' },
        });
    }
    async getOrderForPayment(userId, orderId) {
        const order = await this.orderRepository.findOne({
            where: { id: orderId, userId },
        });
        if (!order) {
            throw new common_1.NotFoundException('Đơn hàng không tồn tại');
        }
        if (order.paymentStatus === order_entity_1.PaymentStatus.PAID) {
            throw new common_1.BadRequestException('Đơn hàng đã được thanh toán');
        }
        return order;
    }
    sortObject(obj) {
        const sorted = {};
        const keys = Object.keys(obj).sort();
        for (const key of keys) {
            sorted[key] = obj[key];
        }
        return sorted;
    }
    formatDate(date, short = false) {
        const pad = (n) => n.toString().padStart(2, '0');
        const y = date.getFullYear().toString();
        const m = pad(date.getMonth() + 1);
        const d = pad(date.getDate());
        const h = pad(date.getHours());
        const min = pad(date.getMinutes());
        const s = pad(date.getSeconds());
        return short ? `${y}${m}${d}${h}${min}${s}` : `${y}${m}${d}${h}${min}${s}`;
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(payment_transaction_entity_1.PaymentTransaction)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        config_1.ConfigService])
], PaymentService);
//# sourceMappingURL=payment.service.js.map