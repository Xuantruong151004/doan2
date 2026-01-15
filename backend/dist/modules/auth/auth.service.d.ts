import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { Admin } from '../../entities/admin.entity';
import { RegisterDto, LoginDto, AdminLoginDto } from './dto/auth.dto';
export declare class AuthService {
    private userRepository;
    private adminRepository;
    private jwtService;
    constructor(userRepository: Repository<User>, adminRepository: Repository<Admin>, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
            fullName: string;
        };
        accessToken: string;
    }>;
    customerLogin(loginDto: LoginDto): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
            fullName: string;
            customerType: import("../../entities/user.entity").CustomerType;
            loyaltyPoints: number;
        };
        accessToken: string;
    }>;
    adminLogin(loginDto: AdminLoginDto): Promise<{
        message: string;
        admin: {
            id: number;
            email: string;
            fullName: string;
            role: string;
            permissions: string[];
        };
        accessToken: string;
    }>;
    validateUser(userId: number, type: string): Promise<User | Admin>;
    private generateToken;
}
