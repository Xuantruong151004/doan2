import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import { Product } from '../../entities/product.entity';

/**
 * COMPARE SERVICE - So sánh sản phẩm
 * Chức năng: Lấy thông tin chi tiết nhiều sản phẩm cùng lúc và format specifications để so sánh.
 */
@Injectable()
export class CompareService {
    constructor(
        @InjectRepository(Product)
        private productRepository: Repository<Product>,
    ) { }

    async compareProducts(productIds: number[]) {
        if (productIds.length < 2 || productIds.length > 4) {
            throw new BadRequestException('Chọn từ 2 đến 4 sản phẩm để so sánh');
        }

        const products = await this.productRepository.find({
            where: { id: In(productIds), isActive: true },
            relations: ['category', 'reviews'],
        });

        if (products.length < 2) {
            throw new BadRequestException('Không đủ sản phẩm hợp lệ để so sánh');
        }

        // Tính rating trung bình cho mỗi sản phẩm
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

        // Thu thập tất cả spec keys để tạo bảng so sánh
        const allSpecKeys = new Set<string>();
        productsWithRating.forEach((p) => {
            if (p.specifications) {
                Object.keys(p.specifications).forEach((key) => allSpecKeys.add(key));
            }
        });

        // Tạo comparison table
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
}
