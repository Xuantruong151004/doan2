import { Repository } from 'typeorm';
import { Wishlist } from '../../entities/wishlist.entity';
import { Product } from '../../entities/product.entity';
import { QueryWishlistDto } from './dto/wishlist.dto';
export declare class WishlistService {
    private wishlistRepository;
    private productRepository;
    constructor(wishlistRepository: Repository<Wishlist>, productRepository: Repository<Product>);
    addToWishlist(userId: number, productId: number): Promise<{
        message: string;
    }>;
    removeFromWishlist(userId: number, productId: number): Promise<{
        message: string;
    }>;
    getWishlist(userId: number, query: QueryWishlistDto): Promise<{
        data: {
            id: number;
            product: Product;
            addedAt: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    isInWishlist(userId: number, productId: number): Promise<{
        isInWishlist: boolean;
    }>;
    toggleWishlist(userId: number, productId: number): Promise<{
        isInWishlist: boolean;
        message: string;
    }>;
    getWishlistCount(userId: number): Promise<{
        count: number;
    }>;
}
