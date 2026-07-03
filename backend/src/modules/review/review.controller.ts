/**
 * REVIEW CONTROLLER - Xử lý đánh giá sản phẩm
 * Chức năng: Cho phép user gửi đánh giá, admin duyệt và phản hồi đánh giá
 */
import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    ParseIntPipe,
    Request,
} from '@nestjs/common';
import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/review.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('reviews')
export class ReviewController {
    constructor(private readonly reviewService: ReviewService) { }

    @Get('product/:productId')
    findByProduct(@Param('productId', ParseIntPipe) productId: number) {
        return this.reviewService.findByProduct(productId);
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Request() req, @Body() createReviewDto: CreateReviewDto) {
        return this.reviewService.create(req.user.id, createReviewDto);
    }

    // Admin endpoints
    @Get('pending')
    @UseGuards(JwtAuthGuard, AdminGuard)
    findPending() {
        return this.reviewService.findPending();
    }

    @Patch(':id/approve')
    @UseGuards(JwtAuthGuard, AdminGuard)
    approve(@Param('id', ParseIntPipe) id: number) {
        return this.reviewService.approve(id);
    }

    @Patch(':id/respond')
    @UseGuards(JwtAuthGuard, AdminGuard)
    respond(@Param('id', ParseIntPipe) id: number, @Body('response') response: string) {
        return this.reviewService.addAdminResponse(id, response);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, AdminGuard)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.reviewService.remove(id);
    }
}
