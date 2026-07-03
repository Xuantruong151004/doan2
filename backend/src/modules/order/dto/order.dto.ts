import {
    IsString,
    IsNumber,
    IsOptional,
    IsArray,
    IsEnum,
    ValidateNested,
    Min,
    IsNotEmpty,
    IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { OrderStatus, PaymentMethod } from '../../../entities/order.entity';

export class OrderItemDto {
    @IsNumber()
    productId: number;

    @IsNumber()
    @Min(1)
    quantity: number;
}

export class CreateOrderDto {
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => OrderItemDto)
    items: OrderItemDto[];

    @IsEnum(PaymentMethod)
    @IsOptional()
    paymentMethod?: PaymentMethod;

    @IsString()
    @IsNotEmpty()
    shippingName: string;

    @IsString()
    @IsNotEmpty()
    shippingPhone: string;

    @IsString()
    @IsNotEmpty()
    shippingAddress: string;

    @IsString()
    @IsOptional()
    shippingCity?: string;

    @IsString()
    @IsOptional()
    shippingDistrict?: string;

    @IsString()
    @IsOptional()
    shippingWard?: string;

    @IsNumber()
    @IsOptional()
    discountAmount?: number;

    @IsNumber()
    @IsOptional()
    shippingFee?: number;

    @IsString()
    @IsOptional()
    notes?: string;

    @IsString()
    @IsOptional()
    voucherCode?: string;
}

export class UpdateOrderStatusDto {
    @IsEnum(OrderStatus)
    status: OrderStatus;

    @IsString()
    @IsOptional()
    adminNotes?: string;
}

export class QueryOrderDto {
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    page?: number;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    limit?: number;

    @IsOptional()
    @IsEnum(OrderStatus)
    status?: OrderStatus;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    userId?: number;

    @IsOptional()
    @IsDateString()
    startDate?: string;

    @IsOptional()
    @IsDateString()
    endDate?: string;
}
