/**
 * ORDER SCHEDULER SERVICE - Tự động hóa tiến độ đơn hàng
 * Chức năng: Chạy ngầm (Cron job) để tự động cập nhật trạng thái đơn hàng theo thời gian (Confirmed -> Processing -> Shipping -> Delivered).
 */
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan, In } from 'typeorm';

import { Order, OrderStatus, PaymentStatus } from '../../entities/order.entity';

@Injectable()
export class OrderSchedulerService {
    private readonly logger = new Logger(OrderSchedulerService.name);

    constructor(
        @InjectRepository(Order)
        private orderRepository: Repository<Order>,
    ) { }

    /**
     * Runs every hour to auto-progress order status:
     * - 1 day after confirmed → processing
     * - 2 days after confirmed → shipping
     * - 3 days after confirmed → delivered
     */
    @Cron(CronExpression.EVERY_HOUR)
    async handleOrderStatusProgression() {
        this.logger.log('Running order status auto-progression...');

        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
        const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);

        // Update confirmed orders older than 1 day to processing
        const confirmedToProcessing = await this.orderRepository.update(
            {
                status: OrderStatus.CONFIRMED,
                updatedAt: LessThan(oneDayAgo),
            },
            { status: OrderStatus.PROCESSING }
        );
        if (confirmedToProcessing.affected > 0) {
            this.logger.log(`Updated ${confirmedToProcessing.affected} orders to PROCESSING`);
        }

        // Update processing orders older than 2 days to shipping
        const processingToShipping = await this.orderRepository.update(
            {
                status: OrderStatus.PROCESSING,
                updatedAt: LessThan(twoDaysAgo),
            },
            {
                status: OrderStatus.SHIPPING,
                shippedAt: now,
            }
        );
        if (processingToShipping.affected > 0) {
            this.logger.log(`Updated ${processingToShipping.affected} orders to SHIPPING`);
        }

        // Update shipping orders older than 3 days to delivered
        const shippingToDelivered = await this.orderRepository.update(
            {
                status: OrderStatus.SHIPPING,
                updatedAt: LessThan(threeDaysAgo),
            },
            {
                status: OrderStatus.DELIVERED,
                deliveredAt: now,
                paymentStatus: PaymentStatus.PAID,
                paidAt: now,
            }
        );
        if (shippingToDelivered.affected > 0) {
            this.logger.log(`Updated ${shippingToDelivered.affected} orders to DELIVERED`);
        }

        this.logger.log('Order status auto-progression completed');
    }

    /**
     * Manual trigger to progress all orders immediately (for testing)
     */
    async progressAllOrdersNow() {
        const now = new Date();

        // Progress confirmed → processing
        await this.orderRepository.update(
            { status: OrderStatus.CONFIRMED },
            { status: OrderStatus.PROCESSING }
        );

        // Progress processing → shipping
        await this.orderRepository.update(
            { status: OrderStatus.PROCESSING },
            {
                status: OrderStatus.SHIPPING,
                shippedAt: now,
            }
        );

        // Progress shipping → delivered
        await this.orderRepository.update(
            { status: OrderStatus.SHIPPING },
            {
                status: OrderStatus.DELIVERED,
                deliveredAt: now,
                paymentStatus: PaymentStatus.PAID,
                paidAt: now,
            }
        );

        return { message: 'All orders have been progressed' };
    }
}
