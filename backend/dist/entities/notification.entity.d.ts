import { User } from './user.entity';
export declare enum NotificationType {
    ORDER_STATUS_CHANGED = "order_status_changed",
    PAYMENT_RECEIVED = "payment_received",
    NEW_REVIEW = "new_review",
    LOW_STOCK = "low_stock",
    NEW_ORDER = "new_order",
    VOUCHER_EXPIRING = "voucher_expiring",
    ORDER_CANCELLED = "order_cancelled",
    SYSTEM = "system"
}
export declare enum NotificationUserType {
    CUSTOMER = "customer",
    ADMIN = "admin"
}
export declare class Notification {
    id: number;
    userId: number;
    user: User;
    userType: NotificationUserType;
    type: NotificationType;
    title: string;
    message: string;
    data: Record<string, any>;
    isRead: boolean;
    readAt: Date;
    createdAt: Date;
}
