/**
 * AUTH CONTROLLER - API xác thực người dùng
 * Chức năng: Cung cấp các endpoint đăng ký khách hàng, đăng nhập (Khách hàng & Admin).
 */
import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, AdminLoginDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('customer/register')
    async register(@Body() registerDto: RegisterDto) {
        return this.authService.register(registerDto);
    }

    @Post('customer/login')
    @HttpCode(HttpStatus.OK)
    async customerLogin(@Body() loginDto: LoginDto) {
        return this.authService.customerLogin(loginDto);
    }

    @Post('admin/login')
    @HttpCode(HttpStatus.OK)
    async adminLogin(@Body() loginDto: AdminLoginDto) {
        return this.authService.adminLogin(loginDto);
    }
}
