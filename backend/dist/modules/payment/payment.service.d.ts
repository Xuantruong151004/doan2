import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { Order } from '../../entities/order.entity';
import { PaymentTransaction } from '../../entities/payment-transaction.entity';
import { CreatePaymentDto } from './dto/payment.dto';
export declare class PaymentService {
    private orderRepository;
    private transactionRepository;
    private configService;
    constructor(orderRepository: Repository<Order>, transactionRepository: Repository<PaymentTransaction>, configService: ConfigService);
    createVnpayPayment(userId: number, dto: CreatePaymentDto): Promise<{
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
    createMomoPayment(userId: number, dto: CreatePaymentDto): Promise<{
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
    getTransactionsByOrder(orderId: number): Promise<PaymentTransaction[]>;
    private getOrderForPayment;
    private sortObject;
    private formatDate;
}
