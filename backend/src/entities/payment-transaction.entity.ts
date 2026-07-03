import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Order } from './order.entity';

export enum PaymentProvider {
    VNPAY = 'vnpay',
    MOMO = 'momo',
}

export enum TransactionStatus {
    PENDING = 'pending',
    SUCCESS = 'success',
    FAILED = 'failed',
    REFUNDED = 'refunded',
}

/**
 * PAYMENT TRANSACTION ENTITY - Log giao dịch thanh toán
 * Chức năng: Lưu trữ chi tiết giao dịch từ cổng thanh toán (VNPay, MoMo), bao gồm trạng thái, mã giao dịch và response gốc.
 */
@Entity('payment_transactions')
export class PaymentTransaction {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    orderId: number;

    @ManyToOne(() => Order)
    @JoinColumn({ name: 'order_id' })
    order: Order;

    @Column({
        type: 'enum',
        enum: PaymentProvider,
    })
    provider: PaymentProvider;

    @Column({ length: 100, nullable: true })
    transactionId: string;

    @Column({ type: 'decimal', precision: 15, scale: 2 })
    amount: number;

    @Column({
        type: 'enum',
        enum: TransactionStatus,
        default: TransactionStatus.PENDING,
    })
    status: TransactionStatus;

    @Column({ length: 10, nullable: true })
    responseCode: string;

    @Column({ type: 'text', nullable: true })
    responseMessage: string;

    @Column({ type: 'json', nullable: true })
    rawResponse: Record<string, any>;

    @Column({ length: 500, nullable: true })
    paymentUrl: string;

    @CreateDateColumn()
    createdAt: Date;
}
