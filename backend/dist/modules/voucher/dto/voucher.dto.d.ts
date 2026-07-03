import { VoucherType } from '../../../entities/voucher.entity';
export declare class CreateVoucherDto {
    code: string;
    name: string;
    description?: string;
    type: VoucherType;
    value: number;
    minOrderAmount?: number;
    maxDiscountAmount?: number;
    usageLimit?: number;
    userUsageLimit?: number;
    startDate: string;
    endDate: string;
    isActive?: boolean;
    applicableCategories?: number[];
    applicableProducts?: number[];
}
export declare class UpdateVoucherDto {
    name?: string;
    description?: string;
    type?: VoucherType;
    value?: number;
    minOrderAmount?: number;
    maxDiscountAmount?: number;
    usageLimit?: number;
    userUsageLimit?: number;
    startDate?: string;
    endDate?: string;
    isActive?: boolean;
    applicableCategories?: number[];
    applicableProducts?: number[];
}
export declare class ValidateVoucherDto {
    code: string;
    orderAmount: number;
    productIds?: number[];
    categoryIds?: number[];
}
export declare class QueryVoucherDto {
    page?: number;
    limit?: number;
    search?: string;
    isActive?: boolean;
    type?: VoucherType;
}
