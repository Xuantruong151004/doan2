/**
 * COMPARE CONTROLLER - API so sánh sản phẩm
 * Chức năng: So sánh chi tiết thông số kỹ thuật giữa 2-4 sản phẩm.
 */
import { Controller, Post, Body } from '@nestjs/common';
import { CompareService } from './compare.service';
import { CompareProductsDto } from './dto/compare.dto';

@Controller('products')
export class CompareController {
    constructor(private readonly compareService: CompareService) { }

    @Post('compare')
    compareProducts(@Body() dto: CompareProductsDto) {
        return this.compareService.compareProducts(dto.productIds);
    }
}
