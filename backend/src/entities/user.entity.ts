import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { Order } from './order.entity';
import { Review } from './review.entity';
import { Wishlist } from './wishlist.entity';

export enum CustomerType {
    REGULAR = 'regular',
    SILVER = 'silver',
    GOLD = 'gold',
    PLATINUM = 'platinum',
}

/**
 * USER ENTITY - Đại diện cho khách hàng
 * Chức năng: Lưu trữ thông tin tài khoản khách hàng, địa chỉ, điểm tích lũy và loại thành viên.
 */
@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 255, unique: true })
    email: string;

    @Column({ length: 255 })
    passwordHash: string;

    @Column({ length: 100 })
    fullName: string;

    @Column({ length: 20, nullable: true })
    phone: string;

    @Column({ length: 500, nullable: true })
    avatarUrl: string;

    // Address
    @Column({ type: 'text', nullable: true })
    address: string;

    @Column({ length: 100, nullable: true })
    city: string;

    @Column({ length: 100, nullable: true })
    district: string;

    @Column({ length: 100, nullable: true })
    ward: string;

    // Customer Classification
    @Column({
        type: 'enum',
        enum: CustomerType,
        default: CustomerType.REGULAR,
    })
    customerType: CustomerType;

    @Column({ default: 0 })
    loyaltyPoints: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
    totalSpent: number;

    // Status
    @Column({ default: true })
    isActive: boolean;

    @Column({ default: false })
    emailVerified: boolean;

    // Relations
    @OneToMany(() => Order, (order) => order.user)
    orders: Order[];

    @OneToMany(() => Review, (review) => review.user)
    reviews: Review[];

    @OneToMany(() => Wishlist, (wishlist) => wishlist.user)
    wishlists: Wishlist[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    lastLoginAt: Date;
}
