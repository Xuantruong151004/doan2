import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Order } from './order.entity';
import { Product } from './product.entity';

@Entity('order_items')
export class OrderItem {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    orderId: number;

    @ManyToOne(() => Order, (order) => order.orderItems)
    @JoinColumn({ name: 'order_id' })
    order: Order;

    @Column()
    productId: number;

    @ManyToOne(() => Product, (product) => product.orderItems)
    @JoinColumn({ name: 'product_id' })
    product: Product;

    // Product snapshot at time of order
    @Column({ length: 255 })
    productName: string;

    @Column({ length: 100, nullable: true })
    productSku: string;

    @Column({ length: 500, nullable: true })
    productImage: string;

    // Pricing
    @Column({ type: 'decimal', precision: 15, scale: 2 })
    unitPrice: number;

    @Column({ default: 1 })
    quantity: number;

    @Column({ type: 'decimal', precision: 15, scale: 2 })
    subtotal: number;

    @CreateDateColumn()
    createdAt: Date;
}
