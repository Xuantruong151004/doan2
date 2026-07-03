import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Wishlist } from '../../entities/wishlist.entity';
import { Product } from '../../entities/product.entity';
import { QueryWishlistDto } from './dto/wishlist.dto';

/**
 * WISHLIST SERVICE - Logic danh sách yêu thích
 * Chức năng: Thêm/xóa sản phẩm yêu thích, lấy danh sách với pagination, kiểm tra trạng thái.
 */
@Injectable()
export class WishlistService {
    constructor(
        @InjectRepository(Wishlist)
        private wishlistRepository: Repository<Wishlist>,
        @InjectRepository(Product)
        private productRepository: Repository<Product>,
    ) { }

    async addToWishlist(userId: number, productId: number) {
        // Kiểm tra sản phẩm tồn tại
        const product = await this.productRepository.findOne({
            where: { id: productId, isActive: true },
        });

        if (!product) {
            throw new BadRequestException('Sản phẩm không tồn tại');
        }

        // Kiểm tra đã thêm chưa
        const existing = await this.wishlistRepository.findOne({
            where: { userId, productId },
        });

        if (existing) {
            throw new BadRequestException('Sản phẩm đã có trong danh sách yêu thích');
        }

        const wishlist = this.wishlistRepository.create({ userId, productId });
        await this.wishlistRepository.save(wishlist);

        return { message: 'Đã thêm vào danh sách yêu thích' };
    }

    async removeFromWishlist(userId: number, productId: number) {
        const wishlist = await this.wishlistRepository.findOne({
            where: { userId, productId },
        });

        if (!wishlist) {
            throw new BadRequestException('Sản phẩm không có trong danh sách yêu thích');
        }

        await this.wishlistRepository.remove(wishlist);
        return { message: 'Đã xóa khỏi danh sách yêu thích' };
    }

    async getWishlist(userId: number, query: QueryWishlistDto) {
        const { page = 1, limit = 10 } = query;

        const [data, total] = await this.wishlistRepository.findAndCount({
            where: { userId },
            relations: ['product', 'product.category'],
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            data: data.map((w) => ({
                id: w.id,
                product: w.product,
                addedAt: w.createdAt,
            })),
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async isInWishlist(userId: number, productId: number) {
        const exists = await this.wishlistRepository.findOne({
            where: { userId, productId },
        });
        return { isInWishlist: !!exists };
    }

    async toggleWishlist(userId: number, productId: number) {
        const existing = await this.wishlistRepository.findOne({
            where: { userId, productId },
        });

        if (existing) {
            await this.wishlistRepository.remove(existing);
            return { isInWishlist: false, message: 'Đã xóa khỏi danh sách yêu thích' };
        }

        const product = await this.productRepository.findOne({
            where: { id: productId, isActive: true },
        });

        if (!product) {
            throw new BadRequestException('Sản phẩm không tồn tại');
        }

        const wishlist = this.wishlistRepository.create({ userId, productId });
        await this.wishlistRepository.save(wishlist);
        return { isInWishlist: true, message: 'Đã thêm vào danh sách yêu thích' };
    }

    async getWishlistCount(userId: number) {
        const count = await this.wishlistRepository.count({ where: { userId } });
        return { count };
    }
}
