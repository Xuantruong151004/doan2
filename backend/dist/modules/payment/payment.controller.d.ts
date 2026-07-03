import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/payment.dto';
export declare class PaymentController {
    private readonly paymentService;
    constructor(paymentService: PaymentService);
    createVnpayPayment(req: any, dto: CreatePaymentDto): Promise<{
        paymentUrl: string;
        transactionId: number;
        orderCode: string;
    }>;
    handleVnpayReturn(query: Record<string, string>): Promise<{
        success: boolean;
        message: string;
        orderCode?: undefined;
        amount?: undefined;
        responseCode?: undefined;
    } | {
        success: boolean;
        message: string;
        orderCode: string;
        amount: number;
        responseCode?: undefined;
    } | {
        success: boolean;
        message: string;
        responseCode: string;
        orderCode: string;
        amount?: undefined;
    }>;
    handleVnpayIpn(query: Record<string, string>): Promise<{
        RspCode: string;
        Message: string;
    }>;
    createMomoPayment(req: any, dto: CreatePaymentDto): Promise<{
        paymentUrl: any;
        transactionId: number;
        orderCode: string;
    }>;
    handleMomoCallback(body: Record<string, any>): Promise<{
        success: boolean;
        message: string;
        orderCode?: undefined;
    } | {
        success: boolean;
        message: any;
        orderCode: string;
    }>;
    handleMomoIpn(body: Record<string, any>): Promise<{
        success: boolean;
        message: string;
        orderCode?: undefined;
    } | {
        success: boolean;
        message: any;
        orderCode: string;
    }>;
    getTransactions(orderId: number): Promise<import("../../entities/payment-transaction.entity").PaymentTransaction[]>;
}
