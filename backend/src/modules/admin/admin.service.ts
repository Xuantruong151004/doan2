/**
 * ADMIN SERVICE - Logic xử lý quản trị
 * Chức năng: Quản lý tài khoản admin, phân quyền role/permission và tính toán số liệu thống kê Dashboard.
 */
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Admin } from '../../entities/admin.entity';
import { Role } from '../../entities/role.entity';
import { Permission } from '../../entities/permission.entity';
import { Product } from '../../entities/product.entity';
import { User } from '../../entities/user.entity';
import { Order, OrderStatus } from '../../entities/order.entity';
import { CreateAdminDto, UpdateAdminDto, CreateRoleDto, UpdateRoleDto } from './dto/admin.dto';

@Injectable()
export class AdminService {
    constructor(
        @InjectRepository(Admin)
        private adminRepository: Repository<Admin>,
        @InjectRepository(Role)
        private roleRepository: Repository<Role>,
        @InjectRepository(Permission)
        private permissionRepository: Repository<Permission>,
        @InjectRepository(Product)
        private productRepository: Repository<Product>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(Order)
        private orderRepository: Repository<Order>,
    ) { }

    // Admin Management
    async createAdmin(createAdminDto: CreateAdminDto): Promise<Admin> {
        const { email, password, fullName, phone, roleId } = createAdminDto;

        const existingAdmin = await this.adminRepository.findOne({ where: { email } });
        if (existingAdmin) {
            throw new ConflictException('Email already registered');
        }

        const role = await this.roleRepository.findOne({ where: { id: roleId } });
        if (!role) {
            throw new NotFoundException('Role not found');
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const admin = this.adminRepository.create({
            email,
            passwordHash,
            fullName,
            phone,
            roleId,
        });

        const savedAdmin = await this.adminRepository.save(admin);
        delete savedAdmin.passwordHash;
        return savedAdmin;
    }

    async findAllAdmins(): Promise<Admin[]> {
        const admins = await this.adminRepository.find({
            relations: ['role'],
            order: { createdAt: 'DESC' },
        });

        return admins.map((admin) => {
            delete admin.passwordHash;
            return admin;
        });
    }

    async findOneAdmin(id: number): Promise<Admin> {
        const admin = await this.adminRepository.findOne({
            where: { id },
            relations: ['role', 'role.permissions'],
        });

        if (!admin) {
            throw new NotFoundException('Admin not found');
        }

        delete admin.passwordHash;
        return admin;
    }

    async updateAdmin(id: number, updateAdminDto: UpdateAdminDto): Promise<Admin> {
        const admin = await this.adminRepository.findOne({ where: { id } });

        if (!admin) {
            throw new NotFoundException('Admin not found');
        }

        if (updateAdminDto.password) {
            updateAdminDto['passwordHash'] = await bcrypt.hash(updateAdminDto.password, 10);
            delete updateAdminDto.password;
        }

        Object.assign(admin, updateAdminDto);
        const savedAdmin = await this.adminRepository.save(admin);
        delete savedAdmin.passwordHash;
        return savedAdmin;
    }

    async deleteAdmin(id: number): Promise<void> {
        const admin = await this.adminRepository.findOne({ where: { id } });

        if (!admin) {
            throw new NotFoundException('Admin not found');
        }

        await this.adminRepository.remove(admin);
    }

    // Role Management
    async createRole(createRoleDto: CreateRoleDto): Promise<Role> {
        const { name, description, permissions } = createRoleDto;

        const existingRole = await this.roleRepository.findOne({ where: { name } });
        if (existingRole) {
            throw new ConflictException('Role name already exists');
        }

        const role = this.roleRepository.create({ name, description });
        const savedRole = await this.roleRepository.save(role);

        // Create permissions
        if (permissions && permissions.length > 0) {
            for (const perm of permissions) {
                const permission = this.permissionRepository.create({
                    roleId: savedRole.id,
                    resource: perm.resource,
                    action: perm.action,
                });
                await this.permissionRepository.save(permission);
            }
        }

        return this.findOneRole(savedRole.id);
    }

    async findAllRoles(): Promise<Role[]> {
        return this.roleRepository.find({
            relations: ['permissions'],
            order: { name: 'ASC' },
        });
    }

    async findOneRole(id: number): Promise<Role> {
        const role = await this.roleRepository.findOne({
            where: { id },
            relations: ['permissions'],
        });

        if (!role) {
            throw new NotFoundException('Role not found');
        }

        return role;
    }

    async updateRole(id: number, updateRoleDto: UpdateRoleDto): Promise<Role> {
        const role = await this.roleRepository.findOne({ where: { id } });

        if (!role) {
            throw new NotFoundException('Role not found');
        }

        if (updateRoleDto.name) role.name = updateRoleDto.name;
        if (updateRoleDto.description) role.description = updateRoleDto.description;

        await this.roleRepository.save(role);

        // Update permissions if provided
        if (updateRoleDto.permissions) {
            // Delete existing permissions
            await this.permissionRepository.delete({ roleId: id });

            // Create new permissions
            for (const perm of updateRoleDto.permissions) {
                const permission = this.permissionRepository.create({
                    roleId: id,
                    resource: perm.resource,
                    action: perm.action,
                });
                await this.permissionRepository.save(permission);
            }
        }

        return this.findOneRole(id);
    }

    async deleteRole(id: number): Promise<void> {
        const role = await this.roleRepository.findOne({ where: { id } });

        if (!role) {
            throw new NotFoundException('Role not found');
        }

        // Check if role is in use
        const adminCount = await this.adminRepository.count({ where: { roleId: id } });
        if (adminCount > 0) {
            throw new ConflictException('Cannot delete role that is assigned to admins');
        }

        await this.roleRepository.remove(role);
    }

    // Dashboard Statistics
    async getDashboardStats() {
        // Get total products
        const totalProducts = await this.productRepository.count({ where: { isActive: true } });

        // Get total customers
        const totalCustomers = await this.userRepository.count({ where: { isActive: true } });

        // Get pending orders count
        const pendingOrders = await this.orderRepository.count({ where: { status: OrderStatus.PENDING } });

        // Get total orders count
        const totalOrders = await this.orderRepository.count();

        // Get monthly revenue (current month)
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

        const revenueResult = await this.orderRepository
            .createQueryBuilder('order')
            .select('SUM(order.totalAmount)', 'total')
            .where('order.status NOT IN (:...excludedStatus)', { excludedStatus: [OrderStatus.CANCELLED, OrderStatus.REFUNDED] })
            .andWhere('order.createdAt >= :startOfMonth', { startOfMonth })
            .andWhere('order.createdAt <= :endOfMonth', { endOfMonth })
            .getRawOne();

        const monthlyRevenue = parseFloat(revenueResult?.total) || 0;

        // Get recent orders (5 most recent)
        const recentOrders = await this.orderRepository.find({
            relations: ['user', 'orderItems'],
            order: { createdAt: 'DESC' },
            take: 5,
        });

        // Get top selling products
        const topProducts = await this.productRepository
            .createQueryBuilder('product')
            .select(['product.id', 'product.name', 'product.imageUrl', 'product.price', 'product.salePrice'])
            .where('product.isActive = :isActive', { isActive: true })
            .orderBy('product.stockQuantity', 'ASC')
            .take(5)
            .getMany();

        return {
            stats: {
                totalProducts,
                totalCustomers,
                pendingOrders,
                totalOrders,
                monthlyRevenue,
            },
            recentOrders: recentOrders.map(order => ({
                id: order.id,
                orderCode: order.orderCode,
                customerName: order.shippingName,
                totalAmount: order.totalAmount,
                status: order.status,
                createdAt: order.createdAt,
            })),
            topProducts: topProducts.map(product => ({
                id: product.id,
                name: product.name,
                imageUrl: product.imageUrl,
                price: product.salePrice || product.price,
            })),
        };
    }
}
