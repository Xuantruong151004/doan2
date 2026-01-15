import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsWhere } from 'typeorm';

import { Product } from '../../entities/product.entity';
import { CreateProductDto, UpdateProductDto, QueryProductDto } from './dto/product.dto';

@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Product)
        private productRepository: Repository<Product>,
    ) { }

    async create(createProductDto: CreateProductDto): Promise<Product> {
        const slug = this.generateSlug(createProductDto.name);
        const product = this.productRepository.create({
            ...createProductDto,
            slug,
        });
        return this.productRepository.save(product);
    }

    async findAll(query: QueryProductDto) {
        const {
            page = 1,
            limit = 10,
            search,
            categoryId,
            brand,
            minPrice,
            maxPrice,
            isActive = true,
            isFeatured,
            sortBy = 'createdAt',
            sortOrder = 'DESC',
        } = query;

        const where: FindOptionsWhere<Product> = { isActive };

        if (categoryId) where.categoryId = categoryId;
        if (brand) where.brand = brand;
        if (isFeatured !== undefined) where.isFeatured = isFeatured;

        const queryBuilder = this.productRepository
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.category', 'category')
            .where(where);

        if (search) {
            queryBuilder.andWhere(
                '(product.name LIKE :search OR product.description LIKE :search OR product.brand LIKE :search)',
                { search: `%${search}%` },
            );
        }

        if (minPrice) {
            queryBuilder.andWhere('product.price >= :minPrice', { minPrice });
        }

        if (maxPrice) {
            queryBuilder.andWhere('product.price <= :maxPrice', { maxPrice });
        }

        queryBuilder
            .orderBy(`product.${sortBy}`, sortOrder)
            .skip((page - 1) * limit)
            .take(limit);

        const [data, total] = await queryBuilder.getManyAndCount();

        return {
            data,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: number): Promise<Product> {
        const product = await this.productRepository.findOne({
            where: { id },
            relations: ['category', 'reviews', 'reviews.user'],
        });

        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        return product;
    }

    async findBySlug(slug: string): Promise<Product> {
        const product = await this.productRepository.findOne({
            where: { slug },
            relations: ['category', 'reviews', 'reviews.user'],
        });

        if (!product) {
            throw new NotFoundException(`Product not found`);
        }

        return product;
    }

    async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
        const product = await this.findOne(id);

        if (updateProductDto.name && updateProductDto.name !== product.name) {
            updateProductDto['slug'] = this.generateSlug(updateProductDto.name);
        }

        Object.assign(product, updateProductDto);
        return this.productRepository.save(product);
    }

    async remove(id: number): Promise<void> {
        const product = await this.findOne(id);
        await this.productRepository.remove(product);
    }

    async updateStock(id: number, quantity: number): Promise<Product> {
        const product = await this.findOne(id);
        product.stockQuantity = quantity;
        return this.productRepository.save(product);
    }

    async getFeaturedProducts(limit: number = 8): Promise<Product[]> {
        return this.productRepository.find({
            where: { isFeatured: true, isActive: true },
            relations: ['category'],
            take: limit,
            order: { createdAt: 'DESC' },
        });
    }

    private generateSlug(name: string): string {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim() + '-' + Date.now();
    }
}
