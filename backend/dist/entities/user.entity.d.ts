import { Order } from './order.entity';
import { Review } from './review.entity';
export declare enum CustomerType {
    REGULAR = "regular",
    SILVER = "silver",
    GOLD = "gold",
    PLATINUM = "platinum"
}
export declare class User {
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
    customerType: CustomerType;
    loyaltyPoints: number;
    totalSpent: number;
    isActive: boolean;
    emailVerified: boolean;
    orders: Order[];
    reviews: Review[];
    createdAt: Date;
    updatedAt: Date;
    lastLoginAt: Date;
}
