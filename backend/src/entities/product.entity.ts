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

    // Pricing
    @Column({ type: 'decimal', precision: 15, scale: 2 })
    price: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    salePrice: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    costPrice: number;

    // Inventory
    @Column({ length: 100, unique: true, nullable: true })
    sku: string;

    @Column({ default: 0 })
    stockQuantity: number;

    @Column({ default: 10 })
    lowStockThreshold: number;

    // Product Details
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

    // Images
    @Column({ length: 500, nullable: true })
    imageUrl: string;

    @Column({ type: 'json', nullable: true })
    gallery: string[];

    // Specifications
    @Column({ type: 'json', nullable: true })
    specifications: Record<string, any>;

    // Category
    @Column({ nullable: true })
    categoryId: number;

    @ManyToOne(() => Category, (category) => category.products)
    @JoinColumn({ name: 'category_id' })
    category: Category;

    // Status
    @Column({ default: true })
    isActive: boolean;

    @Column({ default: false })
    isFeatured: boolean;

    // SEO
    @Column({ length: 255, nullable: true })
    metaTitle: string;

    @Column({ type: 'text', nullable: true })
    metaDescription: string;

    // Relations
    @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
    orderItems: OrderItem[];

    @OneToMany(() => Review, (review) => review.product)
    reviews: Review[];

    // Timestamps
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
