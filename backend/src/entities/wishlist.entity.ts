import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
    Unique,
} from 'typeorm';
import { User } from './user.entity';
import { Product } from './product.entity';

/**
 * WISHLIST ENTITY - Danh sách yêu thích
 * Chức năng: Lưu trữ sản phẩm mà user đã thêm vào danh sách yêu thích.
 */
@Entity('wishlists')
@Unique(['userId', 'productId'])
export class Wishlist {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @ManyToOne(() => User, (user) => user.wishlists)
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column()
    productId: number;

    @ManyToOne(() => Product, (product) => product.wishlists)
    @JoinColumn({ name: 'productId' })
    product: Product;

    @CreateDateColumn()
    createdAt: Date;
}
