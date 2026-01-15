import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order, OrderStatus, PaymentStatus } from '../../entities/order.entity';
import { OrderItem } from '../../entities/order-item.entity';
import { Product } from '../../entities/product.entity';
import { User } from '../../entities/user.entity';
import { CreateOrderDto, UpdateOrderStatusDto, QueryOrderDto } from './dto/order.dto';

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
    ) { }

    async create(userId: number, createOrderDto: CreateOrderDto): Promise<Order> {
        const { items, ...orderData } = createOrderDto;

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

        const totalAmount = subtotal - (orderData.discountAmount || 0) + (orderData.shippingFee || 0);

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

        const savedOrder = await this.orderRepository.save(order);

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

        return this.findOne(savedOrder.id);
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

        return this.orderRepository.save(order);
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

        order.status = OrderStatus.CANCELLED;
        return this.orderRepository.save(order);
    }

    private generateOrderCode(): string {
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 6).toUpperCase();
        return `ORD-${timestamp}-${random}`;
    }
}
