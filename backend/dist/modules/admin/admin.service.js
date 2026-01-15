"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = require("bcrypt");
const admin_entity_1 = require("../../entities/admin.entity");
const role_entity_1 = require("../../entities/role.entity");
const permission_entity_1 = require("../../entities/permission.entity");
const product_entity_1 = require("../../entities/product.entity");
const user_entity_1 = require("../../entities/user.entity");
const order_entity_1 = require("../../entities/order.entity");
let AdminService = class AdminService {
    constructor(adminRepository, roleRepository, permissionRepository, productRepository, userRepository, orderRepository) {
        this.adminRepository = adminRepository;
        this.roleRepository = roleRepository;
        this.permissionRepository = permissionRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
    }
    async createAdmin(createAdminDto) {
        const { email, password, fullName, phone, roleId } = createAdminDto;
        const existingAdmin = await this.adminRepository.findOne({ where: { email } });
        if (existingAdmin) {
            throw new common_1.ConflictException('Email already registered');
        }
        const role = await this.roleRepository.findOne({ where: { id: roleId } });
        if (!role) {
            throw new common_1.NotFoundException('Role not found');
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
    async findAllAdmins() {
        const admins = await this.adminRepository.find({
            relations: ['role'],
            order: { createdAt: 'DESC' },
        });
        return admins.map((admin) => {
            delete admin.passwordHash;
            return admin;
        });
    }
    async findOneAdmin(id) {
        const admin = await this.adminRepository.findOne({
            where: { id },
            relations: ['role', 'role.permissions'],
        });
        if (!admin) {
            throw new common_1.NotFoundException('Admin not found');
        }
        delete admin.passwordHash;
        return admin;
    }
    async updateAdmin(id, updateAdminDto) {
        const admin = await this.adminRepository.findOne({ where: { id } });
        if (!admin) {
            throw new common_1.NotFoundException('Admin not found');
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
    async deleteAdmin(id) {
        const admin = await this.adminRepository.findOne({ where: { id } });
        if (!admin) {
            throw new common_1.NotFoundException('Admin not found');
        }
        await this.adminRepository.remove(admin);
    }
    async createRole(createRoleDto) {
        const { name, description, permissions } = createRoleDto;
        const existingRole = await this.roleRepository.findOne({ where: { name } });
        if (existingRole) {
            throw new common_1.ConflictException('Role name already exists');
        }
        const role = this.roleRepository.create({ name, description });
        const savedRole = await this.roleRepository.save(role);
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
    async findAllRoles() {
        return this.roleRepository.find({
            relations: ['permissions'],
            order: { name: 'ASC' },
        });
    }
    async findOneRole(id) {
        const role = await this.roleRepository.findOne({
            where: { id },
            relations: ['permissions'],
        });
        if (!role) {
            throw new common_1.NotFoundException('Role not found');
        }
        return role;
    }
    async updateRole(id, updateRoleDto) {
        const role = await this.roleRepository.findOne({ where: { id } });
        if (!role) {
            throw new common_1.NotFoundException('Role not found');
        }
        if (updateRoleDto.name)
            role.name = updateRoleDto.name;
        if (updateRoleDto.description)
            role.description = updateRoleDto.description;
        await this.roleRepository.save(role);
        if (updateRoleDto.permissions) {
            await this.permissionRepository.delete({ roleId: id });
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
    async deleteRole(id) {
        const role = await this.roleRepository.findOne({ where: { id } });
        if (!role) {
            throw new common_1.NotFoundException('Role not found');
        }
        const adminCount = await this.adminRepository.count({ where: { roleId: id } });
        if (adminCount > 0) {
            throw new common_1.ConflictException('Cannot delete role that is assigned to admins');
        }
        await this.roleRepository.remove(role);
    }
    async getDashboardStats() {
        const totalProducts = await this.productRepository.count({ where: { isActive: true } });
        const totalCustomers = await this.userRepository.count({ where: { isActive: true } });
        const pendingOrders = await this.orderRepository.count({ where: { status: order_entity_1.OrderStatus.PENDING } });
        const totalOrders = await this.orderRepository.count();
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
        const revenueResult = await this.orderRepository
            .createQueryBuilder('order')
            .select('SUM(order.totalAmount)', 'total')
            .where('order.status NOT IN (:...excludedStatus)', { excludedStatus: [order_entity_1.OrderStatus.CANCELLED, order_entity_1.OrderStatus.REFUNDED] })
            .andWhere('order.createdAt >= :startOfMonth', { startOfMonth })
            .andWhere('order.createdAt <= :endOfMonth', { endOfMonth })
            .getRawOne();
        const monthlyRevenue = parseFloat(revenueResult?.total) || 0;
        const recentOrders = await this.orderRepository.find({
            relations: ['user', 'orderItems'],
            order: { createdAt: 'DESC' },
            take: 5,
        });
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
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(admin_entity_1.Admin)),
    __param(1, (0, typeorm_1.InjectRepository)(role_entity_1.Role)),
    __param(2, (0, typeorm_1.InjectRepository)(permission_entity_1.Permission)),
    __param(3, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(4, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(5, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AdminService);
//# sourceMappingURL=admin.service.js.map