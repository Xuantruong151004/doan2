/**
 * ADMIN MODULE - Phân hệ quản trị
 * Chức năng: Kết nối Controller, Service và cấu hình toàn bộ Entity cần thiết cho hoạt động quản trị.
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { Admin } from '../../entities/admin.entity';
import { Role } from '../../entities/role.entity';
import { Permission } from '../../entities/permission.entity';
import { Product } from '../../entities/product.entity';
import { User } from '../../entities/user.entity';
import { Order } from '../../entities/order.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Admin, Role, Permission, Product, User, Order])],
    controllers: [AdminController],
    providers: [AdminService],
    exports: [AdminService],
})
export class AdminModule { }

