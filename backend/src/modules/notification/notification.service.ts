import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Notification, NotificationType, NotificationUserType } from '../../entities/notification.entity';
import { NotificationGateway } from './notification.gateway';
import { QueryNotificationDto } from './dto/notification.dto';

/**
 * NOTIFICATION SERVICE - Logic thông báo
 * Chức năng: Tạo thông báo, gửi real-time qua WebSocket, quản lý trạng thái đọc, đếm unread.
 */
@Injectable()
export class NotificationService {
    constructor(
        @InjectRepository(Notification)
        private notificationRepository: Repository<Notification>,
        private notificationGateway: NotificationGateway,
    ) { }

    /**
     * Tạo và gửi notification cho customer
     */
    async notifyCustomer(
        userId: number,
        type: NotificationType,
        title: string,
        message: string,
        data?: Record<string, any>,
    ): Promise<Notification> {
        const notification = await this.createNotification(
            userId,
            NotificationUserType.CUSTOMER,
            type,
            title,
            message,
            data,
        );

        // Gửi real-time qua WebSocket
        this.notificationGateway.sendToUser(userId, 'customer', 'notification', {
            id: notification.id,
            type: notification.type,
            title: notification.title,
            message: notification.message,
            data: notification.data,
            createdAt: notification.createdAt,
        });

        return notification;
    }

    /**
     * Tạo và gửi notification cho admin
     */
    async notifyAdmin(
        type: NotificationType,
        title: string,
        message: string,
        data?: Record<string, any>,
    ): Promise<Notification> {
        const notification = await this.createNotification(
            null,
            NotificationUserType.ADMIN,
            type,
            title,
            message,
            data,
        );

        // Gửi real-time cho tất cả admin
        this.notificationGateway.sendToAllAdmins('notification', {
            id: notification.id,
            type: notification.type,
            title: notification.title,
            message: notification.message,
            data: notification.data,
            createdAt: notification.createdAt,
        });

        return notification;
    }

    /**
     * Lấy danh sách notification
     */
    async getNotifications(userId: number, userType: string, query: QueryNotificationDto) {
        const { page = 1, limit = 20, type } = query;

        const where: any = { userType };
        if (userType === 'customer') {
            where.userId = userId;
        }
        if (type) {
            where.type = type;
        }

        const [data, total] = await this.notificationRepository.findAndCount({
            where,
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });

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

    /**
     * Đánh dấu đã đọc
     */
    async markAsRead(id: number, userId: number): Promise<Notification> {
        const notification = await this.notificationRepository.findOne({
            where: { id },
        });

        if (notification) {
            notification.isRead = true;
            notification.readAt = new Date();
            return this.notificationRepository.save(notification);
        }

        return notification;
    }

    /**
     * Đánh dấu tất cả đã đọc
     */
    async markAllAsRead(userId: number, userType: string): Promise<void> {
        const where: any = { isRead: false, userType };
        if (userType === 'customer') {
            where.userId = userId;
        }

        await this.notificationRepository.update(where, {
            isRead: true,
            readAt: new Date(),
        });
    }

    /**
     * Đếm thông báo chưa đọc
     */
    async getUnreadCount(userId: number, userType: string): Promise<{ count: number }> {
        const where: any = { isRead: false, userType };
        if (userType === 'customer') {
            where.userId = userId;
        }

        const count = await this.notificationRepository.count({ where });
        return { count };
    }

    /**
     * Tạo notification record
     */
    private async createNotification(
        userId: number | null,
        userType: NotificationUserType,
        type: NotificationType,
        title: string,
        message: string,
        data?: Record<string, any>,
    ): Promise<Notification> {
        const notification = this.notificationRepository.create({
            userId,
            userType,
            type,
            title,
            message,
            data,
        });

        return this.notificationRepository.save(notification);
    }
}
