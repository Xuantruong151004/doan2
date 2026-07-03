import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order, OrderStatus, PaymentStatus } from '../../entities/order.entity';
import { OrderItem } from '../../entities/order-item.entity';
import { Product } from '../../entities/product.entity';
import { User } from '../../entities/user.entity';
import { CreateOrderDto, UpdateOrderStatusDto, QueryOrderDto } from './dto/order.dto';
import { VoucherService } from '../voucher/voucher.service';
import { NotificationService } from '../notification/notification.service';
import { NotificationType } from '../../entities/notification.entity';

/**
 * ORDER SERVICE - Logic xử lý đơn hàng
 * Chức năng: Tạo đơn hàng (trừ tồn kho, tính điểm thưởng), quản lý trạng thái giao hàng, thanh toán và hủy đơn.
 */
@Injectable()
export class OrderService {
    constructor(
        @InjectRepository(Order)
        private orderRepository: Repository<Order>,
        @InjectRepository(OrderItem)
        private orderItemRepository: Repository<OrderItem>,
        @InjectRepository(Product)
        private productRepository: Repository<Product>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private voucherService: VoucherService,
        private notificationService: NotificationService,
    ) { }

    async create(userId: number, createOrderDto: CreateOrderDto): Promise<Order> {
        const { items, voucherCode, ...orderData } = createOrderDto;

        // Validate products and calculate totals
        let subtotal = 0;
        const orderItems: Partial<OrderItem>[] = [];

        for (const item of items) {
            const product = await this.productRepository.findOne({
                where: { id: item.productId, isActive: true },
            });

            if (!product) {
                throw new NotFoundException(`Product with ID ${item.productId} not found`);
            }

            if (product.stockQuantity < item.quantity) {
                throw new BadRequestException(`Insufficient stock for product: ${product.name}`);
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

            // Update stock
            product.stockQuantity -= item.quantity;
            await this.productRepository.save(product);
        }

        let discountAmount = orderData.discountAmount || 0;
        const shippingFee = orderData.shippingFee || 0;

        const totalAmount = subtotal - discountAmount + shippingFee;

        // Generate order code
        const orderCode = this.generateOrderCode();

        // Create order
        const order = this.orderRepository.create({
            ...orderData,
            orderCode,
            userId,
            subtotal,
            totalAmount,
        });

        // Áp dụng voucher nếu có
        if (voucherCode) {
            order.voucherCode = voucherCode.toUpperCase();
        }

        const savedOrder = await this.orderRepository.save(order);

        // Xử lý voucher sau khi có orderId
        if (voucherCode) {
            const voucherDiscount = await this.voucherService.applyVoucher(
                userId,
                voucherCode,
                subtotal,
                savedOrder.id,
            );
            // Cập nhật lại discount và total
            savedOrder.discountAmount = voucherDiscount;
            savedOrder.totalAmount = subtotal - voucherDiscount + shippingFee;
            await this.orderRepository.save(savedOrder);
        }

        // Create order items
        for (const item of orderItems) {
            const orderItem = this.orderItemRepository.create({
                ...item,
                orderId: savedOrder.id,
            });
            await this.orderItemRepository.save(orderItem);
        }

        // Update user total spent
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (user) {
            user.totalSpent = Number(user.totalSpent) + totalAmount;
            user.loyaltyPoints += Math.floor(totalAmount / 100000); // 1 point per 100k VND
            await this.userRepository.save(user);
        }

        const result = await this.findOne(savedOrder.id);

        // Gửi thông báo cho admin
        await this.notificationService.notifyAdmin(
            NotificationType.NEW_ORDER,
            'Đơn hàng mới',
            `Đơn hàng ${savedOrder.orderCode} từ khách hàng, tổng tiền: ${Number(savedOrder.totalAmount).toLocaleString('vi-VN')}đ`,
            { orderId: savedOrder.id, orderCode: savedOrder.orderCode },
        );

        return result;
    }

    async findAll(query: QueryOrderDto) {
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

    async findByUser(userId: number) {
        return this.orderRepository.find({
            where: { userId },
            relations: ['orderItems'],
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: number): Promise<Order> {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: ['orderItems', 'user'],
        });

        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }

        return order;
    }

    async updateStatus(id: number, updateDto: UpdateOrderStatusDto): Promise<Order> {
        const order = await this.findOne(id);

        order.status = updateDto.status;

        if (updateDto.status === OrderStatus.SHIPPING) {
            order.shippedAt = new Date();
        }

        if (updateDto.status === OrderStatus.DELIVERED) {
            order.deliveredAt = new Date();
            order.paymentStatus = PaymentStatus.PAID;
            order.paidAt = new Date();
        }

        if (updateDto.adminNotes) {
            order.adminNotes = updateDto.adminNotes;
        }

        const saved = await this.orderRepository.save(order);

        // Gửi thông báo cho khách hàng
        const statusMessages: Record<string, string> = {
            [OrderStatus.CONFIRMED]: 'Đơn hàng đã được xác nhận',
            [OrderStatus.PROCESSING]: 'Đơn hàng đang được xử lý',
            [OrderStatus.SHIPPING]: 'Đơn hàng đang được giao',
            [OrderStatus.DELIVERED]: 'Đơn hàng đã giao thành công',
        };

        if (statusMessages[updateDto.status]) {
            await this.notificationService.notifyCustomer(
                order.userId,
                NotificationType.ORDER_STATUS_CHANGED,
                'Cập nhật đơn hàng',
                `${statusMessages[updateDto.status]} - Mã đơn: ${order.orderCode}`,
                { orderId: order.id, orderCode: order.orderCode, status: updateDto.status },
            );
        }

        return saved;
    }

    async cancelOrder(id: number, userId?: number): Promise<Order> {
        const order = await this.findOne(id);

        if (userId && order.userId !== userId) {
            throw new BadRequestException('You can only cancel your own orders');
        }

        if (![OrderStatus.PENDING, OrderStatus.CONFIRMED].includes(order.status)) {
            throw new BadRequestException('Cannot cancel order in current status');
        }

        // Restore stock
        for (const item of order.orderItems) {
            const product = await this.productRepository.findOne({
                where: { id: item.productId },
            });
            if (product) {
                product.stockQuantity += item.quantity;
                await this.productRepository.save(product);
            }
        }

        // Hoàn lại voucher nếu có
        if (order.voucherCode) {
            await this.voucherService.revertVoucher(order.id);
        }

        order.status = OrderStatus.CANCELLED;
        const saved = await this.orderRepository.save(order);

        // Gửi thông báo huỷ đơn
        await this.notificationService.notifyCustomer(
            order.userId,
            NotificationType.ORDER_CANCELLED,
            'Đơn hàng đã hủy',
            `Đơn hàng ${order.orderCode} đã được hủy`,
            { orderId: order.id, orderCode: order.orderCode },
        );

        return saved;
    }

    private generateOrderCode(): string {
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 6).toUpperCase();
        return `ORD-${timestamp}-${random}`;
    }
}
