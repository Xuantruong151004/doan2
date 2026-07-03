/**
 * REVIEW DTO - Đối tượng vận chuyển dữ liệu đánh giá
 * Chức năng: Định nghĩa cấu trúc dữ liệu khi tạo mới hoặc cập nhật đánh giá sản phẩm (Rating, Comment, Images)
 */
import { IsNumber, IsString, IsOptional, IsArray, Min, Max, IsNotEmpty } from 'class-validator';

export class CreateReviewDto {
    @IsNumber()
    productId: number;

    @IsNumber()
    @Min(1)
    @Max(5)
    rating: number;

    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    comment?: string;

    @IsArray()
    @IsOptional()
    images?: string[];

    @IsNumber()
    @IsOptional()
    orderId?: number;
}

export class UpdateReviewDto {
    @IsNumber()
    @IsOptional()
    @Min(1)
    @Max(5)
    rating?: number;

    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    comment?: string;

    @IsArray()
    @IsOptional()
    images?: string[];
}
