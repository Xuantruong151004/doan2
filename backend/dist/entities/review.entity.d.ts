import { Product } from './product.entity';
import { User } from './user.entity';
import { Order } from './order.entity';
export declare class Review {
    id: number;
    productId: number;
    product: Product;
    userId: number;
    user: User;
    orderId: number;
    order: Order;
    rating: number;
    title: string;
    comment: string;
    images: string[];
    isApproved: boolean;
    isVerifiedPurchase: boolean;
    adminResponse: string;
    respondedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}
