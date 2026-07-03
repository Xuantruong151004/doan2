import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Product } from './product.entity';
import { User } from './user.entity';
import { Order } from './order.entity';

/**
 * REVIEW ENTITY - Đánh giá sản phẩm từ người dùng
 * Chức năng: Lưu trữ nội dung đánh giá, số sao, hình ảnh và phản hồi của quản trị viên.
 */
@Entity('reviews')
export class Review {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    productId: number;

    @ManyToOne(() => Product, (product) => product.reviews)
    @JoinColumn({ name: 'product_id' })
    product: Product;

    @Column()
    userId: number;

    @ManyToOne(() => User, (user) => user.reviews)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ nullable: true })
    orderId: number;

    @ManyToOne(() => Order)
    @JoinColumn({ name: 'order_id' })
    order: Order;

    // Review Content
    @Column({ type: 'tinyint' })
    rating: number;

    @Column({ length: 255, nullable: true })
    title: string;

    @Column({ type: 'text', nullable: true })
    comment: string;

    // Media
    @Column({ type: 'json', nullable: true })
    images: string[];

    // Status
    @Column({ default: false })
    isApproved: boolean;

    @Column({ default: false })
    isVerifiedPurchase: boolean;

    // Admin Response
    @Column({ type: 'text', nullable: true })
    adminResponse: string;

    @Column({ type: 'timestamp', nullable: true })
    respondedAt: Date;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
