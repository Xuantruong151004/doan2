/**
 * WISHLIST MODULE - Danh sách yêu thích
 * Chức năng: Kết nối Controller, Service và cấu hình Repository cho Wishlist, Product.
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { WishlistService } from './wishlist.service';
import { WishlistController } from './wishlist.controller';
import { Wishlist } from '../../entities/wishlist.entity';
import { Product } from '../../entities/product.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Wishlist, Product])],
    controllers: [WishlistController],
    providers: [WishlistService],
    exports: [WishlistService],
})
export class WishlistModule { }
