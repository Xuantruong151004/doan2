/**
 * ADMIN CONTROLLER - Trung tâm quản trị hệ thống
 * Chức năng: Quản lý hạ tầng (Admin, Role) và cung cấp dữ liệu thống kê cho Dashboard.
 */
import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    ParseIntPipe,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateAdminDto, UpdateAdminDto, CreateRoleDto, UpdateRoleDto } from './dto/admin.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
    constructor(private readonly adminService: AdminService) { }

    // Dashboard Statistics
    @Get('dashboard/stats')
    getDashboardStats() {
        return this.adminService.getDashboardStats();
    }

    // Admin Management
    @Post('users')
    createAdmin(@Body() createAdminDto: CreateAdminDto) {
        return this.adminService.createAdmin(createAdminDto);
    }

    @Get('users')
    findAllAdmins() {
        return this.adminService.findAllAdmins();
    }

    @Get('users/:id')
    findOneAdmin(@Param('id', ParseIntPipe) id: number) {
        return this.adminService.findOneAdmin(id);
    }

    @Patch('users/:id')
    updateAdmin(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateAdminDto: UpdateAdminDto,
    ) {
        return this.adminService.updateAdmin(id, updateAdminDto);
    }

    @Delete('users/:id')
    deleteAdmin(@Param('id', ParseIntPipe) id: number) {
        return this.adminService.deleteAdmin(id);
    }

    // Role Management
    @Post('roles')
    createRole(@Body() createRoleDto: CreateRoleDto) {
        return this.adminService.createRole(createRoleDto);
    }

    @Get('roles')
    findAllRoles() {
        return this.adminService.findAllRoles();
    }

    @Get('roles/:id')
    findOneRole(@Param('id', ParseIntPipe) id: number) {
        return this.adminService.findOneRole(id);
    }

    @Patch('roles/:id')
    updateRole(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateRoleDto: UpdateRoleDto,
    ) {
        return this.adminService.updateRole(id, updateRoleDto);
    }

    @Delete('roles/:id')
    deleteRole(@Param('id', ParseIntPipe) id: number) {
        return this.adminService.deleteRole(id);
    }
}
