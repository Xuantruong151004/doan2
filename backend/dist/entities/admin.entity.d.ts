import { Role } from './role.entity';
export declare class Admin {
    id: number;
    email: string;
    passwordHash: string;
    fullName: string;
    phone: string;
    avatarUrl: string;
    roleId: number;
    role: Role;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    lastLoginAt: Date;
}
