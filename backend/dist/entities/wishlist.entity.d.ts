import { User } from './user.entity';
import { Product } from './product.entity';
export declare class Wishlist {
    id: number;
    userId: number;
    user: User;
    productId: number;
    product: Product;
    createdAt: Date;
}
