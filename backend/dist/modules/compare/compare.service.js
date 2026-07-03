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
exports.CompareService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("../../entities/product.entity");
let CompareService = class CompareService {
    constructor(productRepository) {
        this.productRepository = productRepository;
    }
    async compareProducts(productIds) {
        if (productIds.length < 2 || productIds.length > 4) {
            throw new common_1.BadRequestException('Chọn từ 2 đến 4 sản phẩm để so sánh');
        }
        const products = await this.productRepository.find({
            where: { id: (0, typeorm_2.In)(productIds), isActive: true },
            relations: ['category', 'reviews'],
        });
        if (products.length < 2) {
            throw new common_1.BadRequestException('Không đủ sản phẩm hợp lệ để so sánh');
        }
        const productsWithRating = products.map((product) => {
            const reviews = product.reviews || [];
            const avgRating = reviews.length > 0
                ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
                : 0;
            return {
                id: product.id,
                name: product.name,
                slug: product.slug,
                imageUrl: product.imageUrl,
                price: product.price,
                salePrice: product.salePrice,
                brand: product.brand,
                model: product.model,
                color: product.color,
                storage: product.storage,
                ram: product.ram,
                category: product.category?.name,
                specifications: product.specifications || {},
                rating: Math.round(avgRating * 10) / 10,
                reviewCount: reviews.length,
            };
        });
        const allSpecKeys = new Set();
        productsWithRating.forEach((p) => {
            if (p.specifications) {
                Object.keys(p.specifications).forEach((key) => allSpecKeys.add(key));
            }
        });
        const comparisonTable = Array.from(allSpecKeys).map((key) => ({
            specName: key,
            values: productsWithRating.map((p) => ({
                productId: p.id,
                value: p.specifications?.[key] ?? 'N/A',
            })),
        }));
        return {
            products: productsWithRating,
            comparisonTable,
            commonSpecs: ['brand', 'model', 'color', 'storage', 'ram', 'price', 'salePrice'],
        };
    }
};
exports.CompareService = CompareService;
exports.CompareService = CompareService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CompareService);
//# sourceMappingURL=compare.service.js.map