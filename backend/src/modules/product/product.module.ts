/**
 * PRODUCT MODULE - Quản lý sản phẩm
 * Chức năng: Kết nối Controller, Service và cấu hình TypeORM cho Product và Category Entities.
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { Product } from '../../entities/product.entity';
import { Category } from '../../entities/category.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Product, Category])],
    controllers: [ProductController],
    providers: [ProductService],
    exports: [ProductService],
})
export class ProductModule { }
