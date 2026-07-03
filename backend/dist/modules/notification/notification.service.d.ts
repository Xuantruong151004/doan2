import { Repository } from 'typeorm';
import { Notification, NotificationType } from '../../entities/notification.entity';
import { NotificationGateway } from './notification.gateway';
import { QueryNotificationDto } from './dto/notification.dto';
export declare class NotificationService {
    private notificationRepository;
    private notificationGateway;
    constructor(notificationRepository: Repository<Notification>, notificationGateway: NotificationGateway);
    notifyCustomer(userId: number, type: NotificationType, title: string, message: string, data?: Record<string, any>): Promise<Notification>;
    notifyAdmin(type: NotificationType, title: string, message: string, data?: Record<string, any>): Promise<Notification>;
    getNotifications(userId: number, userType: string, query: QueryNotificationDto): Promise<{
        data: Notification[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    markAsRead(id: number, userId: number): Promise<Notification>;
    markAllAsRead(userId: number, userType: string): Promise<void>;
    getUnreadCount(userId: number, userType: string): Promise<{
        count: number;
    }>;
    private createNotification;
}
