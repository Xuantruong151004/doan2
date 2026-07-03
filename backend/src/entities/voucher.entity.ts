import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { VoucherUsage } from './voucher-usage.entity';

export enum VoucherType {
    PERCENTAGE = 'percentage',
    FIXED_AMOUNT = 'fixed_amount',
    FREE_SHIPPING = 'free_shipping',
}

/**
 * VOUCHER ENTITY - Mã giảm giá / Coupon
 * Chức năng: Lưu trữ thông tin voucher, loại giảm giá, giới hạn sử dụng, thời hạn và điều kiện áp dụng.
 */
@Entity('vouchers')
export class Voucher {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 50, unique: true })
    code: string;

    @Column({ length: 255 })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    // Loại giảm giá
    @Column({
        type: 'enum',
        enum: VoucherType,
        default: VoucherType.PERCENTAGE,
    })
    type: VoucherType;

    // Giá trị giảm (% hoặc số tiền VND)
    @Column({ type: 'decimal', precision: 15, scale: 2 })
    value: number;

    // Đơn hàng tối thiểu để áp dụng
    @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
    minOrderAmount: number;

    // Giảm tối đa (cho loại percentage)
    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    maxDiscountAmount: number;

    // Giới hạn sử dụng
    @Column({ default: 0 })
    usageLimit: number; // 0 = unlimited

    @Column({ default: 0 })
    usedCount: number;

    @Column({ default: 1 })
    userUsageLimit: number; // Mỗi user dùng tối đa

    // Thời hạn
    @Column({ type: 'timestamp' })
    startDate: Date;

    @Column({ type: 'timestamp' })
    endDate: Date;

    // Trạng thái
    @Column({ default: true })
    isActive: boolean;

    // Điều kiện áp dụng (JSON arrays of IDs)
    @Column({ type: 'json', nullable: true })
    applicableCategories: number[];

    @Column({ type: 'json', nullable: true })
    applicableProducts: number[];

    // Quan hệ
    @OneToMany(() => VoucherUsage, (usage) => usage.voucher)
    usages: VoucherUsage[];

    // Thời gian
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
