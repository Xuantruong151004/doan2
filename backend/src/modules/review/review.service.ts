import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Review } from '../../entities/review.entity';
import { CreateReviewDto, UpdateReviewDto } from './dto/review.dto';

/**
 * REVIEW SERVICE - Quản lý logic đánh giá
 * Chức năng: Lưu trữ, tìm kiếm, duyệt và phản hồi đánh giá sản phẩm.
 */
@Injectable()
export class ReviewService {
    constructor(
        @InjectRepository(Review)
        private reviewRepository: Repository<Review>,
    ) { }

    async create(userId: number, createReviewDto: CreateReviewDto): Promise<Review> {
        // Check if user already reviewed this product
        const existingReview = await this.reviewRepository.findOne({
            where: { userId, productId: createReviewDto.productId },
        });

        if (existingReview) {
            throw new BadRequestException('You have already reviewed this product');
        }

        const review = this.reviewRepository.create({
            ...createReviewDto,
            userId,
        });

        return this.reviewRepository.save(review);
    }

    async findByProduct(productId: number) {
        return this.reviewRepository.find({
            where: { productId, isApproved: true },
            relations: ['user'],
            order: { createdAt: 'DESC' },
        });
    }

    async findPending() {
        return this.reviewRepository.find({
            where: { isApproved: false },
            relations: ['user', 'product'],
            order: { createdAt: 'DESC' },
        });
    }

    async approve(id: number): Promise<Review> {
        const review = await this.reviewRepository.findOne({ where: { id } });

        if (!review) {
            throw new NotFoundException(`Review with ID ${id} not found`);
        }

        review.isApproved = true;
        return this.reviewRepository.save(review);
    }

    async addAdminResponse(id: number, response: string): Promise<Review> {
        const review = await this.reviewRepository.findOne({ where: { id } });

        if (!review) {
            throw new NotFoundException(`Review with ID ${id} not found`);
        }

        review.adminResponse = response;
        review.respondedAt = new Date();
        return this.reviewRepository.save(review);
    }

    async remove(id: number): Promise<void> {
        const review = await this.reviewRepository.findOne({ where: { id } });

        if (!review) {
            throw new NotFoundException(`Review with ID ${id} not found`);
        }

        await this.reviewRepository.remove(review);
    }
}
