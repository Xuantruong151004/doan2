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
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("../../entities/order.entity");
const order_item_entity_1 = require("../../entities/order-item.entity");
const product_entity_1 = require("../../entities/product.entity");
const user_entity_1 = require("../../entities/user.entity");
const voucher_service_1 = require("../voucher/voucher.service");
const notification_service_1 = require("../notification/notification.service");
const notification_entity_1 = require("../../entities/notification.entity");
let OrderService = class OrderService {
    constructor(orderRepository, orderItemRepository, productRepository, userRepository, voucherService, notificationService) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.voucherService = voucherService;
        this.notificationService = notificationService;
    }
    async create(userId, createOrderDto) {
        const { items, voucherCode, ...orderData } = createOrderDto;
        let subtotal = 0;
        const orderItems = [];
        for (const item of items) {
            const product = await this.productRepository.findOne({
                where: { id: item.productId, isActive: true },
            });
            if (!product) {
                throw new common_1.NotFoundException(`Product with ID ${item.productId} not found`);
            }
            if (product.stockQuantity < item.quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for product: ${product.name}`);
            }
            const unitPrice = product.salePrice || product.price;
            const itemSubtotal = unitPrice * item.quantity;
            subtotal += itemSubtotal;
            orderItems.push({
                productId: product.id,
                productName: product.name,
                productSku: product.sku,
                productImage: product.imageUrl,
                unitPrice,
                quantity: item.quantity,
                subtotal: itemSubtotal,
            });
            product.stockQuantity -= item.quantity;
            await this.productRepository.save(product);
        }
        let discountAmount = orderData.discountAmount || 0;
        const shippingFee = orderData.shippingFee || 0;
        const totalAmount = subtotal - discountAmount + shippingFee;
        const orderCode = this.generateOrderCode();
        const order = this.orderRepository.create({
            ...orderData,
            orderCode,
            userId,
            subtotal,
            totalAmount,
        });
        if (voucherCode) {
            order.voucherCode = voucherCode.toUpperCase();
        }
        const savedOrder = await this.orderRepository.save(order);
        if (voucherCode) {
            const voucherDiscount = await this.voucherService.applyVoucher(userId, voucherCode, subtotal, savedOrder.id);
            savedOrder.discountAmount = voucherDiscount;
            savedOrder.totalAmount = subtotal - voucherDiscount + shippingFee;
            await this.orderRepository.save(savedOrder);
        }
        for (const item of orderItems) {
            const orderItem = this.orderItemRepository.create({
                ...item,
                orderId: savedOrder.id,
            });
            await this.orderItemRepository.save(orderItem);
        }
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (user) {
            user.totalSpent = Number(user.totalSpent) + totalAmount;
            user.loyaltyPoints += Math.floor(totalAmount / 100000);
            await this.userRepository.save(user);
        }
        const result = await this.findOne(savedOrder.id);
        await this.notificationService.notifyAdmin(notification_entity_1.NotificationType.NEW_ORDER, 'Đơn hàng mới', `Đơn hàng ${savedOrder.orderCode} từ khách hàng, tổng tiền: ${Number(savedOrder.totalAmount).toLocaleString('vi-VN')}đ`, { orderId: savedOrder.id, orderCode: savedOrder.orderCode });
        return result;
    }
    async findAll(query) {
        const { page = 1, limit = 10, status, userId, startDate, endDate } = query;
        const queryBuilder = this.orderRepository
            .createQueryBuilder('order')
            .leftJoinAndSelect('order.orderItems', 'orderItems')
            .leftJoinAndSelect('order.user', 'user');
        if (status) {
            queryBuilder.andWhere('order.status = :status', { status });
        }
        if (userId) {
            queryBuilder.andWhere('order.userId = :userId', { userId });
        }
        if (startDate) {
            queryBuilder.andWhere('order.createdAt >= :startDate', { startDate });
        }
        if (endDate) {
            queryBuilder.andWhere('order.createdAt <= :endDate', { endDate });
        }
        queryBuilder
            .orderBy('order.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        const [data, total] = await queryBuilder.getManyAndCount();
        return {
            data,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findByUser(userId) {
        return this.orderRepository.find({
            where: { userId },
            relations: ['orderItems'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: ['orderItems', 'user'],
        });
        if (!order) {
            throw new common_1.NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }
    async updateStatus(id, updateDto) {
        const order = await this.findOne(id);
        order.status = updateDto.status;
        if (updateDto.status === order_entity_1.OrderStatus.SHIPPING) {
            order.shippedAt = new Date();
        }
        if (updateDto.status === order_entity_1.OrderStatus.DELIVERED) {
            order.deliveredAt = new Date();
            order.paymentStatus = order_entity_1.PaymentStatus.PAID;
            order.paidAt = new Date();
        }
        if (updateDto.adminNotes) {
            order.adminNotes = updateDto.adminNotes;
        }
        const saved = await this.orderRepository.save(order);
        const statusMessages = {
            [order_entity_1.OrderStatus.CONFIRMED]: 'Đơn hàng đã được xác nhận',
            [order_entity_1.OrderStatus.PROCESSING]: 'Đơn hàng đang được xử lý',
            [order_entity_1.OrderStatus.SHIPPING]: 'Đơn hàng đang được giao',
            [order_entity_1.OrderStatus.DELIVERED]: 'Đơn hàng đã giao thành công',
        };
        if (statusMessages[updateDto.status]) {
            await this.notificationService.notifyCustomer(order.userId, notification_entity_1.NotificationType.ORDER_STATUS_CHANGED, 'Cập nhật đơn hàng', `${statusMessages[updateDto.status]} - Mã đơn: ${order.orderCode}`, { orderId: order.id, orderCode: order.orderCode, status: updateDto.status });
        }
        return saved;
    }
    async cancelOrder(id, userId) {
        const order = await this.findOne(id);
        if (userId && order.userId !== userId) {
            throw new common_1.BadRequestException('You can only cancel your own orders');
        }
        if (![order_entity_1.OrderStatus.PENDING, order_entity_1.OrderStatus.CONFIRMED].includes(order.status)) {
            throw new common_1.BadRequestException('Cannot cancel order in current status');
        }
        for (const item of order.orderItems) {
            const product = await this.productRepository.findOne({
                where: { id: item.productId },
            });
            if (product) {
                product.stockQuantity += item.quantity;
                await this.productRepository.save(product);
            }
        }
        if (order.voucherCode) {
            await this.voucherService.revertVoucher(order.id);
        }
        order.status = order_entity_1.OrderStatus.CANCELLED;
        const saved = await this.orderRepository.save(order);
        await this.notificationService.notifyCustomer(order.userId, notification_entity_1.NotificationType.ORDER_CANCELLED, 'Đơn hàng đã hủy', `Đơn hàng ${order.orderCode} đã được hủy`, { orderId: order.id, orderCode: order.orderCode });
        return saved;
    }
    generateOrderCode() {
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 6).toUpperCase();
        return `ORD-${timestamp}-${random}`;
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __param(2, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(3, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        voucher_service_1.VoucherService,
        notification_service_1.NotificationService])
], OrderService);
//# sourceMappingURL=order.service.js.map