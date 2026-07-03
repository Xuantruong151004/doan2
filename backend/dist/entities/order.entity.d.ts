import { User } from './user.entity';
import { OrderItem } from './order-item.entity';
export declare enum OrderStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    PROCESSING = "processing",
    SHIPPING = "shipping",
    DELIVERED = "delivered",
    CANCELLED = "cancelled",
    REFUNDED = "refunded"
}
export declare enum PaymentMethod {
    COD = "cod",
    BANK_TRANSFER = "bank_transfer",
    CREDIT_CARD = "credit_card",
    E_WALLET = "e_wallet",
    VNPAY = "vnpay",
    MOMO = "momo"
}
export declare enum PaymentStatus {
    PENDING = "pending",
    PAID = "paid",
    FAILED = "failed",
    REFUNDED = "refunded"
}
export declare class Order {
    id: number;
    orderCode: string;
    userId: number;
    user: User;
    subtotal: number;
    discountAmount: number;
    shippingFee: number;
    totalAmount: number;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    paidAt: Date;
    shippingName: string;
    shippingPhone: string;
    shippingAddress: string;
    shippingCity: string;
    shippingDistrict: string;
    shippingWard: string;
    voucherCode: string;
    transactionId: string;
    notes: string;
    adminNotes: string;
    orderItems: OrderItem[];
    createdAt: Date;
    updatedAt: Date;
    shippedAt: Date;
    deliveredAt: Date;
}
