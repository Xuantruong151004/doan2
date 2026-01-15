import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/review.dto';
export declare class ReviewController {
    private readonly reviewService;
    constructor(reviewService: ReviewService);
    findByProduct(productId: number): Promise<import("../../entities").Review[]>;
    create(req: any, createReviewDto: CreateReviewDto): Promise<import("../../entities").Review>;
    findPending(): Promise<import("../../entities").Review[]>;
    approve(id: number): Promise<import("../../entities").Review>;
    respond(id: number, response: string): Promise<import("../../entities").Review>;
    remove(id: number): Promise<void>;
}
