/**
 * VOUCHER MODULE - Quản lý mã giảm giá
 * Chức năng: Kết nối Controller, Service và cấu hình Repository cho Voucher, VoucherUsage.
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { VoucherService } from './voucher.service';
import { VoucherController } from './voucher.controller';
import { Voucher } from '../../entities/voucher.entity';
import { VoucherUsage } from '../../entities/voucher-usage.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Voucher, VoucherUsage])],
    controllers: [VoucherController],
    providers: [VoucherService],
    exports: [VoucherService],
})
export class VoucherModule { }
