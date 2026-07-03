/**
 * PAYMENT MODULE - Tích hợp cổng thanh toán
 * Chức năng: Kết nối Controller, Service và cấu hình Repository cho PaymentTransaction, Order.
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { PaymentTransaction } from '../../entities/payment-transaction.entity';
import { Order } from '../../entities/order.entity';

@Module({
    imports: [TypeOrmModule.forFeature([PaymentTransaction, Order])],
    controllers: [PaymentController],
    providers: [PaymentService],
    exports: [PaymentService],
})
export class PaymentModule { }
