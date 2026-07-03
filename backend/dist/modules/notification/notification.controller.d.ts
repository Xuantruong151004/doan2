import { NotificationService } from './notification.service';
import { QueryNotificationDto } from './dto/notification.dto';
export declare class NotificationController {
    private readonly notificationService;
    constructor(notificationService: NotificationService);
    getNotifications(req: any, query: QueryNotificationDto): Promise<{
        data: import("../../entities").Notification[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getUnreadCount(req: any): Promise<{
        count: number;
    }>;
    markAsRead(id: number, req: any): Promise<import("../../entities").Notification>;
    markAllAsRead(req: any): Promise<void>;
}
