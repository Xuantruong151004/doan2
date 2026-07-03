/**
 * USER CONTROLLER - Quản lý tài khoản người dùng
 * Chức năng: Xem/sửa profile cá nhân, admin quản lý danh sách user và trạng thái hoạt động
 */
import {
    Controller,
    Get,
    Body,
    Patch,
    Param,
    UseGuards,
    ParseIntPipe,
    Request,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/user.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    // Customer endpoints
    @Get('profile')
    @UseGuards(JwtAuthGuard)
    getProfile(@Request() req) {
        return this.userService.getProfile(req.user.id);
    }

    @Patch('profile')
    @UseGuards(JwtAuthGuard)
    updateProfile(@Request() req, @Body() updateDto: UpdateUserDto) {
        return this.userService.updateProfile(req.user.id, updateDto);
    }

    // Admin endpoints
    @Get()
    @UseGuards(JwtAuthGuard, AdminGuard)
    findAll() {
        return this.userService.findAll();
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard, AdminGuard)
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.userService.findOne(id);
    }

    @Patch(':id/toggle-active')
    @UseGuards(JwtAuthGuard, AdminGuard)
    toggleActive(@Param('id', ParseIntPipe) id: number) {
        return this.userService.toggleActive(id);
    }
}
