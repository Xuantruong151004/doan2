import { VoucherUsage } from './voucher-usage.entity';
export declare enum VoucherType {
    PERCENTAGE = "percentage",
    FIXED_AMOUNT = "fixed_amount",
    FREE_SHIPPING = "free_shipping"
}
export declare class Voucher {
    id: number;
    code: string;
    name: string;
    description: string;
    type: VoucherType;
    value: number;
    minOrderAmount: number;
    maxDiscountAmount: number;
    usageLimit: number;
    usedCount: number;
    userUsageLimit: number;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
    applicableCategories: number[];
    applicableProducts: number[];
    usages: VoucherUsage[];
    createdAt: Date;
    updatedAt: Date;
}
