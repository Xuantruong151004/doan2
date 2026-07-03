import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

export enum NotificationType {
    ORDER_STATUS_CHANGED = 'order_status_changed',
    PAYMENT_RECEIVED = 'payment_received',
    NEW_REVIEW = 'new_review',
    LOW_STOCK = 'low_stock',
    NEW_ORDER = 'new_order',
    VOUCHER_EXPIRING = 'voucher_expiring',
    ORDER_CANCELLED = 'order_cancelled',
    SYSTEM = 'system',
}

export enum NotificationUserType {
    CUSTOMER = 'customer',
    ADMIN = 'admin',
}

/**
 * NOTIFICATION ENTITY - Thông báo hệ thống
 * Chức năng: Lưu trữ thông báo cho user/admin với loại, nội dung, trạng thái đã đọc và metadata.
 */
@Entity('notifications')
export class Notification {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true })
    userId: number;

    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({
        type: 'enum',
        enum: NotificationUserType,
        default: NotificationUserType.CUSTOMER,
    })
    userType: NotificationUserType;

    @Column({
        type: 'enum',
        enum: NotificationType,
        default: NotificationType.SYSTEM,
    })
    type: NotificationType;

    @Column({ length: 255 })
    title: string;

    @Column({ type: 'text' })
    message: string;

    // Metadata bổ sung (orderId, productId, etc.)
    @Column({ type: 'json', nullable: true })
    data: Record<string, any>;

    @Column({ default: false })
    isRead: boolean;

    @Column({ type: 'timestamp', nullable: true })
    readAt: Date;

    @CreateDateColumn()
    createdAt: Date;
}
