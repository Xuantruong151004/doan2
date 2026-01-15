import { Repository } from 'typeorm';
import { Review } from '../../entities/review.entity';
import { CreateReviewDto } from './dto/review.dto';
export declare class ReviewService {
    private reviewRepository;
    constructor(reviewRepository: Repository<Review>);
    create(userId: number, createReviewDto: CreateReviewDto): Promise<Review>;
    findByProduct(productId: number): Promise<Review[]>;
    findPending(): Promise<Review[]>;
    approve(id: number): Promise<Review>;
    addAdminResponse(id: number, response: string): Promise<Review>;
    remove(id: number): Promise<void>;
}
