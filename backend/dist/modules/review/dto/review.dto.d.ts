export declare class CreateReviewDto {
    productId: number;
    rating: number;
    title?: string;
    comment?: string;
    images?: string[];
    orderId?: number;
}
export declare class UpdateReviewDto {
    rating?: number;
    title?: string;
    comment?: string;
    images?: string[];
}
