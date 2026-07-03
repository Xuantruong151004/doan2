import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';

import { Order, PaymentStatus, PaymentMethod } from '../../entities/order.entity';
import { PaymentTransaction, PaymentProvider, TransactionStatus } from '../../entities/payment-transaction.entity';
import { CreatePaymentDto } from './dto/payment.dto';

/**
 * PAYMENT SERVICE - Xử lý thanh toán online VNPay & MoMo
 * Chức năng: Tạo URL thanh toán, xử lý callback/IPN, cập nhật trạng thái đơn hàng.
 */
@Injectable()
export class PaymentService {
    constructor(
        @InjectRepository(Order)
        private orderRepository: Repository<Order>,
        @InjectRepository(PaymentTransaction)
        private transactionRepository: Repository<PaymentTransaction>,
        private configService: ConfigService,
    ) { }

    // ==================== VNPAY ====================

    /**
     * Tạo URL thanh toán VNPay
     */
    async createVnpayPayment(userId: number, dto: CreatePaymentDto) {
        const order = await this.getOrderForPayment(userId, dto.orderId);

        const tmnCode = this.configService.get('VNPAY_TMN_CODE', 'DEMO_TMN');
        const secretKey = this.configService.get('VNPAY_HASH_SECRET', 'DEMO_SECRET');
        const vnpUrl = this.configService.get('VNPAY_URL', 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html');
        const returnUrl = this.configService.get('VNPAY_RETURN_URL', 'http://localhost:4200/payment/vnpay/result');

        const date = new Date();
        const createDate = this.formatDate(date);
        const orderId = this.formatDate(date, true);
        const amount = Math.round(Number(order.totalAmount) * 100); // VNPay yêu cầu nhân 100

        const params: Record<string, string> = {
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

        // Sort params and create query string
        const sortedParams = this.sortObject(params);
        const signData = new URLSearchParams(sortedParams).toString();
        const hmac = crypto.createHmac('sha512', secretKey);
        const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');

        sortedParams.vnp_SecureHash = signed;

        const paymentUrl = `${vnpUrl}?${new URLSearchParams(sortedParams).toString()}`;

        // Lưu transaction
        const transaction = this.transactionRepository.create({
            orderId: order.id,
            provider: PaymentProvider.VNPAY,
            amount: Number(order.totalAmount),
            status: TransactionStatus.PENDING,
            paymentUrl,
        });
        await this.transactionRepository.save(transaction);

        return {
            paymentUrl,
            transactionId: transaction.id,
            orderCode: order.orderCode,
        };
    }

    /**
     * Xử lý VNPay return URL (redirect từ VNPay về)
     */
    async handleVnpayReturn(query: Record<string, string>) {
        const secretKey = this.configService.get('VNPAY_HASH_SECRET', 'DEMO_SECRET');
        const secureHash = query.vnp_SecureHash;

        // Xóa hash fields để verify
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

        // Tìm order
        const order = await this.orderRepository.findOne({
            where: { orderCode },
        });

        if (!order) {
            return { success: false, message: 'Đơn hàng không tồn tại' };
        }

        // Lưu transaction result
        const transaction = await this.transactionRepository.findOne({
            where: { orderId: order.id, provider: PaymentProvider.VNPAY },
            order: { createdAt: 'DESC' },
        });

        if (transaction) {
            transaction.transactionId = query.vnp_TransactionNo;
            transaction.responseCode = responseCode;
            transaction.rawResponse = query;
            transaction.status = (isValid && responseCode === '00')
                ? TransactionStatus.SUCCESS
                : TransactionStatus.FAILED;
            await this.transactionRepository.save(transaction);
        }

        if (isValid && responseCode === '00') {
            // Thanh toán thành công
            order.paymentStatus = PaymentStatus.PAID;
            order.paymentMethod = PaymentMethod.VNPAY;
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

    /**
     * Xử lý VNPay IPN (server-to-server notification)
     */
    async handleVnpayIpn(query: Record<string, string>) {
        const result = await this.handleVnpayReturn(query);

        if (result.success) {
            return { RspCode: '00', Message: 'success' };
        }

        return { RspCode: '97', Message: 'Checksum failed' };
    }

    // ==================== MOMO ====================

    /**
     * Tạo thanh toán MoMo
     */
    async createMomoPayment(userId: number, dto: CreatePaymentDto) {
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

        // Tạo signature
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
            // Gọi MoMo API
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody),
            });

            const momoResponse = await response.json();

            // Lưu transaction
            const transaction = this.transactionRepository.create({
                orderId: order.id,
                provider: PaymentProvider.MOMO,
                amount: Number(order.totalAmount),
                status: TransactionStatus.PENDING,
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

            throw new BadRequestException(`MoMo error: ${momoResponse.message || 'Unknown error'}`);
        } catch (error) {
            if (error instanceof BadRequestException) throw error;
            throw new BadRequestException('Không thể kết nối tới MoMo. Vui lòng thử lại.');
        }
    }

    /**
     * Xử lý MoMo callback (redirect)
     */
    async handleMomoCallback(body: Record<string, any>) {
        const orderCode = body.orderId?.split('_')[0];

        const order = await this.orderRepository.findOne({
            where: { orderCode },
        });

        if (!order) {
            return { success: false, message: 'Đơn hàng không tồn tại' };
        }

        // Lưu transaction result
        const transaction = await this.transactionRepository.findOne({
            where: { orderId: order.id, provider: PaymentProvider.MOMO },
            order: { createdAt: 'DESC' },
        });

        if (transaction) {
            transaction.transactionId = body.transId?.toString();
            transaction.responseCode = body.resultCode?.toString();
            transaction.responseMessage = body.message;
            transaction.rawResponse = body;
            transaction.status = body.resultCode === 0
                ? TransactionStatus.SUCCESS
                : TransactionStatus.FAILED;
            await this.transactionRepository.save(transaction);
        }

        if (body.resultCode === 0) {
            order.paymentStatus = PaymentStatus.PAID;
            order.paymentMethod = PaymentMethod.MOMO;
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

    /**
     * Xử lý MoMo IPN
     */
    async handleMomoIpn(body: Record<string, any>) {
        return this.handleMomoCallback(body);
    }

    /**
     * Lấy lịch sử giao dịch thanh toán theo đơn hàng
     */
    async getTransactionsByOrder(orderId: number) {
        return this.transactionRepository.find({
            where: { orderId },
            order: { createdAt: 'DESC' },
        });
    }

    // ==================== PRIVATE HELPERS ====================

    private async getOrderForPayment(userId: number, orderId: number): Promise<Order> {
        const order = await this.orderRepository.findOne({
            where: { id: orderId, userId },
        });

        if (!order) {
            throw new NotFoundException('Đơn hàng không tồn tại');
        }

        if (order.paymentStatus === PaymentStatus.PAID) {
            throw new BadRequestException('Đơn hàng đã được thanh toán');
        }

        return order;
    }

    private sortObject(obj: Record<string, string>): Record<string, string> {
        const sorted: Record<string, string> = {};
        const keys = Object.keys(obj).sort();
        for (const key of keys) {
            sorted[key] = obj[key];
        }
        return sorted;
    }

    private formatDate(date: Date, short = false): string {
        const pad = (n: number) => n.toString().padStart(2, '0');
        const y = date.getFullYear().toString();
        const m = pad(date.getMonth() + 1);
        const d = pad(date.getDate());
        const h = pad(date.getHours());
        const min = pad(date.getMinutes());
        const s = pad(date.getSeconds());
        return short ? `${y}${m}${d}${h}${min}${s}` : `${y}${m}${d}${h}${min}${s}`;
    }
}
