"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WishlistService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const wishlist_entity_1 = require("../../entities/wishlist.entity");
const product_entity_1 = require("../../entities/product.entity");
let WishlistService = class WishlistService {
    constructor(wishlistRepository, productRepository) {
        this.wishlistRepository = wishlistRepository;
        this.productRepository = productRepository;
    }
    async addToWishlist(userId, productId) {
        const product = await this.productRepository.findOne({
            where: { id: productId, isActive: true },
        });
        if (!product) {
            throw new common_1.BadRequestException('Sản phẩm không tồn tại');
        }
        const existing = await this.wishlistRepository.findOne({
            where: { userId, productId },
        });
        if (existing) {
            throw new common_1.BadRequestException('Sản phẩm đã có trong danh sách yêu thích');
        }
        const wishlist = this.wishlistRepository.create({ userId, productId });
        await this.wishlistRepository.save(wishlist);
        return { message: 'Đã thêm vào danh sách yêu thích' };
    }
    async removeFromWishlist(userId, productId) {
        const wishlist = await this.wishlistRepository.findOne({
            where: { userId, productId },
        });
        if (!wishlist) {
            throw new common_1.BadRequestException('Sản phẩm không có trong danh sách yêu thích');
        }
        await this.wishlistRepository.remove(wishlist);
        return { message: 'Đã xóa khỏi danh sách yêu thích' };
    }
    async getWishlist(userId, query) {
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
    async isInWishlist(userId, productId) {
        const exists = await this.wishlistRepository.findOne({
            where: { userId, productId },
        });
        return { isInWishlist: !!exists };
    }
    async toggleWishlist(userId, productId) {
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
            throw new common_1.BadRequestException('Sản phẩm không tồn tại');
        }
        const wishlist = this.wishlistRepository.create({ userId, productId });
        await this.wishlistRepository.save(wishlist);
        return { isInWishlist: true, message: 'Đã thêm vào danh sách yêu thích' };
    }
    async getWishlistCount(userId) {
        const count = await this.wishlistRepository.count({ where: { userId } });
        return { count };
    }
};
exports.WishlistService = WishlistService;
exports.WishlistService = WishlistService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(wishlist_entity_1.Wishlist)),
    __param(1, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], WishlistService);
//# sourceMappingURL=wishlist.service.js.map