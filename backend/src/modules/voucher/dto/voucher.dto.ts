import { IsString, IsEnum, IsNumber, IsOptional, IsBoolean, IsDateString, IsArray, Min, Max, MaxLength, MinLength } from 'class-validator';
import { Type } from 'class-transformer';
import { VoucherType } from '../../../entities/voucher.entity';

/**
 * DTO tạo voucher mới (Admin)
 */
export class CreateVoucherDto {
    @IsString()
    @MinLength(3)
    @MaxLength(50)
    code: string;

    @IsString()
    @MaxLength(255)
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsEnum(VoucherType)
    type: VoucherType;

    @IsNumber()
    @Min(0)
    value: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    minOrderAmount?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    maxDiscountAmount?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    usageLimit?: number;

    @IsOptional()
    @IsNumber()
    @Min(1)
    userUsageLimit?: number;

    @IsDateString()
    startDate: string;

    @IsDateString()
    endDate: string;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

    @IsOptional()
    @IsArray()
    applicableCategories?: number[];

    @IsOptional()
    @IsArray()
    applicableProducts?: number[];
}

/**
 * DTO cập nhật voucher (Admin)
 */
export class UpdateVoucherDto {
    @IsOptional()
    @IsString()
    @MaxLength(255)
    name?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsEnum(VoucherType)
    type?: VoucherType;

    @IsOptional()
    @IsNumber()
    @Min(0)
    value?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    minOrderAmount?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    maxDiscountAmount?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    usageLimit?: number;

    @IsOptional()
    @IsNumber()
    @Min(1)
    userUsageLimit?: number;

    @IsOptional()
    @IsDateString()
    startDate?: string;

    @IsOptional()
    @IsDateString()
    endDate?: string;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

    @IsOptional()
    @IsArray()
    applicableCategories?: number[];

    @IsOptional()
    @IsArray()
    applicableProducts?: number[];
}

/**
 * DTO validate voucher code (User)
 */
export class ValidateVoucherDto {
    @IsString()
    code: string;

    @IsNumber()
    @Min(0)
    orderAmount: number;

    @IsOptional()
    @IsArray()
    productIds?: number[];

    @IsOptional()
    @IsArray()
    categoryIds?: number[];
}

/**
 * DTO query danh sách voucher (Admin)
 */
export class QueryVoucherDto {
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
    @IsBoolean()
    isActive?: boolean;

    @IsOptional()
    @IsEnum(VoucherType)
    type?: VoucherType;
}
