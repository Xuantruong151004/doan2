import {
    IsString,
    IsNumber,
    IsOptional,
    IsBoolean,
    IsArray,
    IsObject,
    Min,
    IsNotEmpty,
    IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsNumber()
    @Min(0)
    price: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    salePrice?: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    costPrice?: number;

    @IsString()
    @IsOptional()
    sku?: string;

    @IsNumber()
    @IsOptional()
    @Min(0)
    stockQuantity?: number;

    @IsNumber()
    @IsOptional()
    lowStockThreshold?: number;

    @IsString()
    @IsOptional()
    brand?: string;

    @IsString()
    @IsOptional()
    model?: string;

    @IsString()
    @IsOptional()
    color?: string;

    @IsString()
    @IsOptional()
    storage?: string;

    @IsString()
    @IsOptional()
    ram?: string;

    @IsString()
    @IsOptional()
    imageUrl?: string;

    @IsArray()
    @IsOptional()
    gallery?: string[];

    @IsObject()
    @IsOptional()
    specifications?: Record<string, any>;

    @IsNumber()
    @IsOptional()
    categoryId?: number;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @IsBoolean()
    @IsOptional()
    isFeatured?: boolean;

    @IsString()
    @IsOptional()
    metaTitle?: string;

    @IsString()
    @IsOptional()
    metaDescription?: string;
}

export class UpdateProductDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsNumber()
    @IsOptional()
    @Min(0)
    price?: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    salePrice?: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    costPrice?: number;

    @IsString()
    @IsOptional()
    sku?: string;

    @IsNumber()
    @IsOptional()
    @Min(0)
    stockQuantity?: number;

    @IsNumber()
    @IsOptional()
    lowStockThreshold?: number;

    @IsString()
    @IsOptional()
    brand?: string;

    @IsString()
    @IsOptional()
    model?: string;

    @IsString()
    @IsOptional()
    color?: string;

    @IsString()
    @IsOptional()
    storage?: string;

    @IsString()
    @IsOptional()
    ram?: string;

    @IsString()
    @IsOptional()
    imageUrl?: string;

    @IsArray()
    @IsOptional()
    gallery?: string[];

    @IsObject()
    @IsOptional()
    specifications?: Record<string, any>;

    @IsNumber()
    @IsOptional()
    categoryId?: number;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @IsBoolean()
    @IsOptional()
    isFeatured?: boolean;

    @IsString()
    @IsOptional()
    metaTitle?: string;

    @IsString()
    @IsOptional()
    metaDescription?: string;
}

export class QueryProductDto {
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    page?: number;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    limit?: number;

    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    categoryId?: number;

    @IsOptional()
    @IsString()
    brand?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    minPrice?: number;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    maxPrice?: number;

    @IsOptional()
    @Type(() => Boolean)
    @IsBoolean()
    isActive?: boolean;

    @IsOptional()
    @Type(() => Boolean)
    @IsBoolean()
    isFeatured?: boolean;

    @IsOptional()
    @IsString()
    sortBy?: string;

    @IsOptional()
    @IsEnum(['ASC', 'DESC'])
    sortOrder?: 'ASC' | 'DESC';
}
