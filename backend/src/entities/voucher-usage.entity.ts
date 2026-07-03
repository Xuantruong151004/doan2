import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Voucher } from './voucher.entity';
import { User } from './user.entity';
import { Order } from './order.entity';

/**
 * VOUCHER USAGE ENTITY - Lịch sử sử dụng voucher
 * Chức năng: Theo dõi ai đã dùng voucher nào, cho đơn hàng nào, giảm bao nhiêu.
 */
@Entity('voucher_usages')
export class VoucherUsage {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    voucherId: number;

    @ManyToOne(() => Voucher, (voucher) => voucher.usages)
    @JoinColumn({ name: 'voucher_id' })
    voucher: Voucher;

    @Column()
    userId: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ nullable: true })
    orderId: number;

    @ManyToOne(() => Order)
    @JoinColumn({ name: 'order_id' })
    order: Order;

    @Column({ type: 'decimal', precision: 15, scale: 2 })
    discountAmount: number;

    @CreateDateColumn()
    usedAt: Date;
}
