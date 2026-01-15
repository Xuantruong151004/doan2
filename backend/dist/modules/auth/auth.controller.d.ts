import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, AdminLoginDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
            customerType: import("../../entities").CustomerType;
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
}
