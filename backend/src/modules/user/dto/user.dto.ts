/**
 * USER DTO - Các đối tượng vận chuyển dữ liệu người dùng
 * Chức năng: Định nghĩa cấu trúc và validate dữ liệu khi cập nhật thông tin User
 */
import { IsString, IsOptional, MinLength } from 'class-validator';

export class UpdateUserDto {
    @IsString()
    @IsOptional()
    fullName?: string;

    @IsString()
    @IsOptional()
    phone?: string;

    @IsString()
    @IsOptional()
    address?: string;

    @IsString()
    @IsOptional()
    city?: string;

    @IsString()
    @IsOptional()
    district?: string;

    @IsString()
    @IsOptional()
    ward?: string;

    @IsString()
    @IsOptional()
    avatarUrl?: string;

    @IsString()
    @IsOptional()
    @MinLength(6)
    password?: string;
}
