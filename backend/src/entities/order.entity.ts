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
}

export enum PaymentStatus {
    PENDING = 'pending',
    PAID = 'paid',
    FAILED = 'failed',
    REFUNDED = 'refunded',
}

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

    // Amounts
    @Column({ type: 'decimal', precision: 15, scale: 2 })
    subtotal: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
    discountAmount: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
    shippingFee: number;

    @Column({ type: 'decimal', precision: 15, scale: 2 })
    totalAmount: number;

    // Status
    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.PENDING,
    })
    status: OrderStatus;

    // Payment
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

    // Shipping Info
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

    // Notes
    @Column({ type: 'text', nullable: true })
    notes: string;

    @Column({ type: 'text', nullable: true })
    adminNotes: string;

    // Order Items
    @OneToMany(() => OrderItem, (orderItem) => orderItem.order, { cascade: true })
    orderItems: OrderItem[];

    // Timestamps
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    shippedAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    deliveredAt: Date;
}
