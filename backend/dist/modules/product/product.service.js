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
exports.ProductService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("../../entities/product.entity");
let ProductService = class ProductService {
    constructor(productRepository) {
        this.productRepository = productRepository;
    }
    async create(createProductDto) {
        const slug = this.generateSlug(createProductDto.name);
        const product = this.productRepository.create({
            ...createProductDto,
            slug,
        });
        const saved = await this.productRepository.save(product);
        return saved;
    }
    async findAll(query) {
        const { page = 1, limit = 10, search, categoryId, brand, minPrice, maxPrice, isActive = true, isFeatured, sortBy = 'createdAt', sortOrder = 'DESC', } = query;
        const where = { isActive };
        if (categoryId)
            where.categoryId = categoryId;
        if (brand)
            where.brand = brand;
        if (isFeatured !== undefined)
            where.isFeatured = isFeatured;
        const queryBuilder = this.productRepository
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.category', 'category')
            .where(where);
        if (search) {
            queryBuilder.andWhere('(product.name LIKE :search OR product.description LIKE :search OR product.brand LIKE :search)', { search: `%${search}%` });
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
    async findOne(id) {
        const product = await this.productRepository.findOne({
            where: { id },
            relations: ['category', 'reviews', 'reviews.user'],
        });
        if (!product) {
            throw new common_1.NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }
    async findBySlug(slug) {
        const product = await this.productRepository.findOne({
            where: { slug },
            relations: ['category', 'reviews', 'reviews.user'],
        });
        if (!product) {
            throw new common_1.NotFoundException(`Product not found`);
        }
        return product;
    }
    async update(id, updateProductDto) {
        const product = await this.productRepository.findOne({
            where: { id },
            relations: ['category', 'reviews', 'reviews.user'],
        });
        if (!product) {
            throw new common_1.NotFoundException(`Product with ID ${id} not found`);
        }
        if (updateProductDto.name && updateProductDto.name !== product.name) {
            updateProductDto['slug'] = this.generateSlug(updateProductDto.name);
        }
        Object.assign(product, updateProductDto);
        const saved = await this.productRepository.save(product);
        return saved;
    }
    async remove(id) {
        const product = await this.productRepository.findOne({ where: { id } });
        if (!product) {
            throw new common_1.NotFoundException(`Product with ID ${id} not found`);
        }
        await this.productRepository.remove(product);
    }
    async updateStock(id, quantity) {
        const product = await this.findOne(id);
        product.stockQuantity = quantity;
        return this.productRepository.save(product);
    }
    async getFeaturedProducts(limit = 8) {
        return this.productRepository.find({
            where: { isFeatured: true, isActive: true },
            relations: ['category'],
            take: limit,
            order: { createdAt: 'DESC' },
        });
    }
    generateSlug(name) {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim() + '-' + Date.now();
    }
};
exports.ProductService = ProductService;
exports.ProductService = ProductService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProductService);
//# sourceMappingURL=product.service.js.map