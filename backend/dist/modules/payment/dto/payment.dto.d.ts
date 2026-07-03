import { PaymentProvider } from '../../../entities/payment-transaction.entity';
export declare class CreatePaymentDto {
    orderId: number;
    provider: PaymentProvider;
    bankCode?: string;
    language?: string;
}
