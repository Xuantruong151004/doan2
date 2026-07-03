/**
 * PRODUCT CONTROLLER - Xử lý API sản phẩm
 * Chức năng: Cung cấp API tìm kiếm, xem chi tiết (Public) và quản lý sản phẩm, tồn kho (Admin).
 */
import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    UseGuards,
    ParseIntPipe,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto, UpdateProductDto, QueryProductDto } from './dto/product.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) { }

    // Public endpoints
    @Get()
    findAll(@Query() query: QueryProductDto) {
        return this.productService.findAll(query);
    }

    @Get('featured')
    getFeatured(@Query('limit') limit?: number) {
        return this.productService.getFeaturedProducts(limit);
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.productService.findOne(id);
    }

    @Get('slug/:slug')
    findBySlug(@Param('slug') slug: string) {
        return this.productService.findBySlug(slug);
    }

    // Admin only endpoints
    @Post()
    @UseGuards(JwtAuthGuard, AdminGuard)
    create(@Body() createProductDto: CreateProductDto) {
        return this.productService.create(createProductDto);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard, AdminGuard)
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateProductDto: UpdateProductDto,
    ) {
        return this.productService.update(id, updateProductDto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, AdminGuard)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.productService.remove(id);
    }

    @Patch(':id/stock')
    @UseGuards(JwtAuthGuard, AdminGuard)
    updateStock(
        @Param('id', ParseIntPipe) id: number,
        @Body('quantity', ParseIntPipe) quantity: number,
    ) {
        return this.productService.updateStock(id, quantity);
    }
}
