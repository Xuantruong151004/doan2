import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private configService;
    private authService;
    constructor(configService: ConfigService, authService: AuthService);
    validate(payload: {
        sub: number;
        type: string;
    }): Promise<{
        userType: string;
        id: number;
        email: string;
        passwordHash: string;
        fullName: string;
        phone: string;
        avatarUrl: string;
        address: string;
        city: string;
        district: string;
        ward: string;
        customerType: import("../../../entities").CustomerType;
        loyaltyPoints: number;
        totalSpent: number;
        isActive: boolean;
        emailVerified: boolean;
        orders: import("../../../entities").Order[];
        reviews: import("../../../entities").Review[];
        wishlists: import("../../../entities").Wishlist[];
        createdAt: Date;
        updatedAt: Date;
        lastLoginAt: Date;
    } | {
        userType: string;
        id: number;
        email: string;
        passwordHash: string;
        fullName: string;
        phone: string;
        avatarUrl: string;
        roleId: number;
        role: import("../../../entities").Role;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        lastLoginAt: Date;
    }>;
}
export {};
