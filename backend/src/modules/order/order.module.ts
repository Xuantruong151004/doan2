/**
 * ORDER MODULE - Quản lý đơn hàng
 * Chức năng: Kết nối Controller, Service và cấu hình Repository cho Order, OrderItem, Product, User.
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { OrderSchedulerService } from './order-scheduler.service';
import { Order } from '../../entities/order.entity';
import { OrderItem } from '../../entities/order-item.entity';
import { Product } from '../../entities/product.entity';
import { User } from '../../entities/user.entity';
import { VoucherModule } from '../voucher/voucher.module';
import { NotificationModule } from '../notification/notification.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Order, OrderItem, Product, User]),
        VoucherModule,
        NotificationModule,
    ],
    controllers: [OrderController],
    providers: [OrderService, OrderSchedulerService],
    exports: [OrderService],
})
export class OrderModule { }

