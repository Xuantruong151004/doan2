/**
 * AUTH SERVICE - Logic xử lý xác thực
 * Chức năng: Đăng ký/đăng nhập khách hàng, đăng nhập admin, tạo JWT token và xác thực người dùng.
 */
import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from '../../entities/user.entity';
import { Admin } from '../../entities/admin.entity';
import { RegisterDto, LoginDto, AdminLoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(Admin)
        private adminRepository: Repository<Admin>,
        private jwtService: JwtService,
    ) { }

    // Customer Registration
    async register(registerDto: RegisterDto) {
        const { email, password, fullName, phone } = registerDto;

        // Check if user exists
        const existingUser = await this.userRepository.findOne({ where: { email } });
        if (existingUser) {
            throw new ConflictException('Email already registered');
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create user
        const user = this.userRepository.create({
            email,
            passwordHash,
            fullName,
            phone,
        });

        await this.userRepository.save(user);

        // Generate token
        const token = this.generateToken(user.id, 'customer');

        return {
            message: 'Registration successful',
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
            },
            accessToken: token,
        };
    }

    // Customer Login
    async customerLogin(loginDto: LoginDto) {
        const { email, password } = loginDto;

        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        if (!user.isActive) {
            throw new UnauthorizedException('Account is disabled');
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Update last login
        user.lastLoginAt = new Date();
        await this.userRepository.save(user);

        const token = this.generateToken(user.id, 'customer');

        return {
            message: 'Login successful',
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                customerType: user.customerType,
                loyaltyPoints: user.loyaltyPoints,
            },
            accessToken: token,
        };
    }

    // Admin Login
    async adminLogin(loginDto: AdminLoginDto) {
        const { email, password } = loginDto;

        const admin = await this.adminRepository.findOne({
            where: { email },
            relations: ['role', 'role.permissions'],
        });

        if (!admin) {
            throw new UnauthorizedException('Invalid credentials');
        }

        if (!admin.isActive) {
            throw new UnauthorizedException('Account is disabled');
        }

        const isPasswordValid = await bcrypt.compare(password, admin.passwordHash);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Update last login
        admin.lastLoginAt = new Date();
        await this.adminRepository.save(admin);

        const token = this.generateToken(admin.id, 'admin');

        return {
            message: 'Login successful',
            admin: {
                id: admin.id,
                email: admin.email,
                fullName: admin.fullName,
                role: admin.role.name,
                permissions: admin.role.permissions.map((p) => `${p.resource}:${p.action}`),
            },
            accessToken: token,
        };
    }

    // Validate User by ID
    async validateUser(userId: number, type: string) {
        if (type === 'customer') {
            return this.userRepository.findOne({ where: { id: userId, isActive: true } });
        } else {
            return this.adminRepository.findOne({
                where: { id: userId, isActive: true },
                relations: ['role', 'role.permissions'],
            });
        }
    }

    private generateToken(userId: number, type: 'customer' | 'admin'): string {
        return this.jwtService.sign({
            sub: userId,
            type,
        });
    }
}
