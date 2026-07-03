/**
 * ADMIN DTO - Đối tượng vận chuyển dữ liệu quản trị
 * Chức năng: Định nghĩa cấu trúc dữ liệu cho quản lý Admin, Vai trò (Role) và Quyền hạn (Permission).
 */
import {
    IsString,
    IsEmail,
    IsNumber,
    IsOptional,
    IsArray,
    ValidateNested,
    MinLength,
    IsNotEmpty,
    IsBoolean,
} from 'class-validator';
import { Type } from 'class-transformer';

// Permission DTO
export class PermissionDto {
    @IsString()
    @IsNotEmpty()
    resource: string;

    @IsString()
    @IsNotEmpty()
    action: string;
}

// Admin DTOs
export class CreateAdminDto {
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsString()
    @IsNotEmpty()
    fullName: string;

    @IsString()
    @IsOptional()
    phone?: string;

    @IsNumber()
    roleId: number;
}

export class UpdateAdminDto {
    @IsString()
    @IsOptional()
    fullName?: string;

    @IsString()
    @IsOptional()
    phone?: string;

    @IsString()
    @IsOptional()
    avatarUrl?: string;

    @IsNumber()
    @IsOptional()
    roleId?: number;

    @IsString()
    @IsOptional()
    @MinLength(6)
    password?: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}

// Role DTOs
export class CreateRoleDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => PermissionDto)
    permissions?: PermissionDto[];
}

export class UpdateRoleDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => PermissionDto)
    permissions?: PermissionDto[];
}
