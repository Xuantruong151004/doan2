/**
 * WISHLIST CONTROLLER - API danh sách yêu thích
 * Chức năng: Thêm/xóa/toggle sản phẩm yêu thích, xem danh sách và kiểm tra trạng thái.
 */
import {
    Controller,
    Get,
    Post,
    Delete,
    Param,
    Query,
    UseGuards,
    ParseIntPipe,
    Request,
} from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { QueryWishlistDto } from './dto/wishlist.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('wishlist')
@UseGuards(JwtAuthGuard)
export class WishlistController {
    constructor(private readonly wishlistService: WishlistService) { }

    @Get()
    getWishlist(@Request() req, @Query() query: QueryWishlistDto) {
        return this.wishlistService.getWishlist(req.user.id, query);
    }

    @Post(':productId')
    addToWishlist(
        @Request() req,
        @Param('productId', ParseIntPipe) productId: number,
    ) {
        return this.wishlistService.addToWishlist(req.user.id, productId);
    }

    @Delete(':productId')
    removeFromWishlist(
        @Request() req,
        @Param('productId', ParseIntPipe) productId: number,
    ) {
        return this.wishlistService.removeFromWishlist(req.user.id, productId);
    }

    @Post(':productId/toggle')
    toggleWishlist(
        @Request() req,
        @Param('productId', ParseIntPipe) productId: number,
    ) {
        return this.wishlistService.toggleWishlist(req.user.id, productId);
    }

    @Get('check/:productId')
    isInWishlist(
        @Request() req,
        @Param('productId', ParseIntPipe) productId: number,
    ) {
        return this.wishlistService.isInWishlist(req.user.id, productId);
    }

    @Get('count')
    getCount(@Request() req) {
        return this.wishlistService.getWishlistCount(req.user.id);
    }
}
