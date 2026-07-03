import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { OrderItem } from './order-item.entity';

export enum OrderStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    PROCESSING = 'processing',
    SHIPPING = 'shipping',
    DELIVERED = 'delivered',
    CANCELLED = 'cancelled',
    REFUNDED = 'refunded',
}

export enum PaymentMethod {
    COD = 'cod',
    BANK_TRANSFER = 'bank_transfer',
    CREDIT_CARD = 'credit_card',
    E_WALLET = 'e_wallet',
    VNPAY = 'vnpay',
    MOMO = 'momo',
}

export enum PaymentStatus {
    PENDING = 'pending',
    PAID = 'paid',
    FAILED = 'failed',
    REFUNDED = 'refunded',
}

/**
 * ORDER ENTITY - Thông tin đơn hàng
 * Chức năng: Lưu trữ thông tin đơn đặt hàng, tổng tiền, trạng thái thanh toán, giao hàng và thông tin người nhận.
 */
@Entity('orders')
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 50, unique: true })
    orderCode: string;

    @Column()
    userId: number;

    @ManyToOne(() => User, (user) => user.orders)
    @JoinColumn({ name: 'user_id' })
    user: User;

    // Số tiền
    @Column({ type: 'decimal', precision: 15, scale: 2 })
    subtotal: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
    discountAmount: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
    shippingFee: number;

    @Column({ type: 'decimal', precision: 15, scale: 2 })
    totalAmount: number;

    // Trạng thái
    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.PENDING,
    })
    status: OrderStatus;

    // Thanh toán
    @Column({
        type: 'enum',
        enum: PaymentMethod,
        default: PaymentMethod.COD,
    })
    paymentMethod: PaymentMethod;

    @Column({
        type: 'enum',
        enum: PaymentStatus,
        default: PaymentStatus.PENDING,
    })
    paymentStatus: PaymentStatus;

    @Column({ type: 'timestamp', nullable: true })
    paidAt: Date;

    // Thông tin giao hàng
    @Column({ length: 100 })
    shippingName: string;

    @Column({ length: 20 })
    shippingPhone: string;

    @Column({ type: 'text' })
    shippingAddress: string;

    @Column({ length: 100, nullable: true })
    shippingCity: string;

    @Column({ length: 100, nullable: true })
    shippingDistrict: string;

    @Column({ length: 100, nullable: true })
    shippingWard: string;

    // Voucher
    @Column({ length: 50, nullable: true })
    voucherCode: string;

    // Mã giao dịch thanh toán online
    @Column({ length: 100, nullable: true })
    transactionId: string;

    // Ghi chú
    @Column({ type: 'text', nullable: true })
    notes: string;

    @Column({ type: 'text', nullable: true })
    adminNotes: string;

    // Chi tiết đơn hàng
    @OneToMany(() => OrderItem, (orderItem) => orderItem.order, { cascade: true })
    orderItems: OrderItem[];

    // Thời gian
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    shippedAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    deliveredAt: Date;
}
