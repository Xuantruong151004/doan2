import { WishlistService } from './wishlist.service';
import { QueryWishlistDto } from './dto/wishlist.dto';
export declare class WishlistController {
    private readonly wishlistService;
    constructor(wishlistService: WishlistService);
    getWishlist(req: any, query: QueryWishlistDto): Promise<{
        data: {
            id: number;
            product: import("../../entities").Product;
            addedAt: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    addToWishlist(req: any, productId: number): Promise<{
        message: string;
    }>;
    removeFromWishlist(req: any, productId: number): Promise<{
        message: string;
    }>;
    toggleWishlist(req: any, productId: number): Promise<{
        isInWishlist: boolean;
        message: string;
    }>;
    isInWishlist(req: any, productId: number): Promise<{
        isInWishlist: boolean;
    }>;
    getCount(req: any): Promise<{
        count: number;
    }>;
}
