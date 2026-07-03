import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from '../../entities/user.entity';
import { UpdateUserDto } from './dto/user.dto';

/**
 * USER SERVICE - Logic xử lý tài khoản người dùng
 * Chức năng: Tìm kiếm user, quản lý profile, cập nhật thông tin và kích hoạt/khóa tài khoản.
 */
@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async findAll() {
        return this.userRepository.find({
            select: ['id', 'email', 'fullName', 'phone', 'customerType', 'loyaltyPoints', 'totalSpent', 'isActive', 'createdAt'],
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: number): Promise<User> {
        const user = await this.userRepository.findOne({
            where: { id },
            relations: ['orders'],
        });

        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }

        // Remove sensitive data
        delete user.passwordHash;
        return user;
    }

    async getProfile(id: number): Promise<User> {
        return this.findOne(id);
    }

    async updateProfile(id: number, updateDto: UpdateUserDto): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id } });

        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }

        if (updateDto.password) {
            updateDto['passwordHash'] = await bcrypt.hash(updateDto.password, 10);
            delete updateDto.password;
        }

        Object.assign(user, updateDto);
        await this.userRepository.save(user);

        delete user.passwordHash;
        return user;
    }

    async toggleActive(id: number): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id } });

        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }

        user.isActive = !user.isActive;
        await this.userRepository.save(user);

        delete user.passwordHash;
        return user;
    }
}
