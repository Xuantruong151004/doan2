import { IsNumber, IsEnum, IsOptional, IsString } from 'class-validator';
import { PaymentProvider } from '../../../entities/payment-transaction.entity';

/**
 * DTO tạo thanh toán online
 */
export class CreatePaymentDto {
    @IsNumber()
    orderId: number;

    @IsEnum(PaymentProvider)
    provider: PaymentProvider;

    @IsOptional()
    @IsString()
    bankCode?: string; // VNPay bank code (VNBANK, VNPAYQR, etc.)

    @IsOptional()
    @IsString()
    language?: string; // 'vn' | 'en'
}
