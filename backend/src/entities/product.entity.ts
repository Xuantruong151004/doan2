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
import { Category } from './category.entity';
import { OrderItem } from './order-item.entity';
import { Review } from './review.entity';
import { Wishlist } from './wishlist.entity';

/**
 * PRODUCT ENTITY - Đại diện cho sản phẩm điện thoại
 * Chức năng: Lưu trữ thông tin chi tiết sản phẩm, giá bán, tồn kho, hình ảnh và SEO.
 */
@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 255 })
    name: string;

    @Column({ length: 255, unique: true })
    slug: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    // Giá cả
    @Column({ type: 'decimal', precision: 15, scale: 2 })
    price: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    salePrice: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    costPrice: number;

    // Kho hàng
    @Column({ length: 100, unique: true, nullable: true })
    sku: string;

    @Column({ default: 0 })
    stockQuantity: number;

    @Column({ default: 10 })
    lowStockThreshold: number;

    // Chi tiết sản phẩm
    @Column({ length: 100, nullable: true })
    brand: string;

    @Column({ length: 100, nullable: true })
    model: string;

    @Column({ length: 50, nullable: true })
    color: string;

    @Column({ length: 50, nullable: true })
    storage: string;

    @Column({ length: 50, nullable: true })
    ram: string;

    // Hình ảnh
    @Column({ length: 500, nullable: true })
    imageUrl: string;

    @Column({ type: 'json', nullable: true })
    gallery: string[];

    // Thông số kỹ thuật
    @Column({ type: 'json', nullable: true })
    specifications: Record<string, any>;

    // Danh mục
    @Column({ nullable: true })
    categoryId: number;

    @ManyToOne(() => Category, (category) => category.products)
    @JoinColumn({ name: 'category_id' })
    category: Category;

    // Trạng thái
    @Column({ default: true })
    isActive: boolean;

    @Column({ default: false })
    isFeatured: boolean;

    // SEO
    @Column({ length: 255, nullable: true })
    metaTitle: string;

    @Column({ type: 'text', nullable: true })
    metaDescription: string;

    // Quan hệ
    @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
    orderItems: OrderItem[];

    @OneToMany(() => Review, (review) => review.product)
    reviews: Review[];

    @OneToMany(() => Wishlist, (wishlist) => wishlist.product)
    wishlists: Wishlist[];

    // Thời gian
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
