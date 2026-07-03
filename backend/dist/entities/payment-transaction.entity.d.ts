import { Order } from './order.entity';
export declare enum PaymentProvider {
    VNPAY = "vnpay",
    MOMO = "momo"
}
export declare enum TransactionStatus {
    PENDING = "pending",
    SUCCESS = "success",
    FAILED = "failed",
    REFUNDED = "refunded"
}
export declare class PaymentTransaction {
    id: number;
    orderId: number;
    order: Order;
    provider: PaymentProvider;
    transactionId: string;
    amount: number;
    status: TransactionStatus;
    responseCode: string;
    responseMessage: string;
    rawResponse: Record<string, any>;
    paymentUrl: string;
    createdAt: Date;
}
