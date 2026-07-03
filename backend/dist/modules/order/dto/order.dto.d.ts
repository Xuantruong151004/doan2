import { OrderStatus, PaymentMethod } from '../../../entities/order.entity';
export declare class OrderItemDto {
    productId: number;
    quantity: number;
}
export declare class CreateOrderDto {
    items: OrderItemDto[];
    paymentMethod?: PaymentMethod;
    shippingName: string;
    shippingPhone: string;
    shippingAddress: string;
    shippingCity?: string;
    shippingDistrict?: string;
    shippingWard?: string;
    discountAmount?: number;
    shippingFee?: number;
    notes?: string;
    voucherCode?: string;
}
export declare class UpdateOrderStatusDto {
    status: OrderStatus;
    adminNotes?: string;
}
export declare class QueryOrderDto {
    page?: number;
    limit?: number;
    status?: OrderStatus;
    userId?: number;
    startDate?: string;
    endDate?: string;
}
