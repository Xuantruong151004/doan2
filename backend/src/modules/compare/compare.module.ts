/**
 * COMPARE MODULE - So sánh sản phẩm
 * Chức năng: Kết nối Controller, Service và Repository cho tính năng so sánh.
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CompareService } from './compare.service';
import { CompareController } from './compare.controller';
import { Product } from '../../entities/product.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Product])],
    controllers: [CompareController],
    providers: [CompareService],
})
export class CompareModule { }
