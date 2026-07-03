/**
 * APP MODULE - Module gốc của Backend
 * Chức năng: Cấu hình hệ thống (Config, Database, Schedule) và kết nối các module chức năng (Auth, Product, Order...)
 */
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';

// Modules
import { AuthModule } from './modules/auth/auth.module';
import { ProductModule } from './modules/product/product.module';
import { CategoryModule } from './modules/category/category.module';
import { OrderModule } from './modules/order/order.module';
import { UserModule } from './modules/user/user.module';
import { ReviewModule } from './modules/review/review.module';
import { AdminModule } from './modules/admin/admin.module';
import { VoucherModule } from './modules/voucher/voucher.module';
import { PaymentModule } from './modules/payment/payment.module';
import { WishlistModule } from './modules/wishlist/wishlist.module';
import { CompareModule } from './modules/compare/compare.module';

import { NotificationModule } from './modules/notification/notification.module';

@Module({
    imports: [
        // Config
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
        }),

        // Schedule (for cron jobs)
        ScheduleModule.forRoot(),

        // Database
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) => ({
                type: 'mysql',
                host: configService.get('DB_HOST', 'localhost'),
                port: configService.get('DB_PORT', 3306),
                username: configService.get('DB_USERNAME', 'root'),
                password: configService.get('DB_PASSWORD', ''),
                database: configService.get('DB_DATABASE', 'phone_shop'),
                entities: [__dirname + '/entities/*.entity{.ts,.js}'],
                synchronize: configService.get('NODE_ENV') === 'development',
                logging: configService.get('NODE_ENV') === 'development',
            }),
            inject: [ConfigService],
        }),



        // Feature Modules
        AuthModule,
        ProductModule,
        CategoryModule,
        OrderModule,
        UserModule,
        ReviewModule,
        AdminModule,
        VoucherModule,
        PaymentModule,
        WishlistModule,
        CompareModule,
        NotificationModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule { }

