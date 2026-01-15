import { Repository } from 'typeorm';
import { Admin } from '../../entities/admin.entity';
import { Role } from '../../entities/role.entity';
import { Permission } from '../../entities/permission.entity';
import { Product } from '../../entities/product.entity';
import { User } from '../../entities/user.entity';
import { Order, OrderStatus } from '../../entities/order.entity';
import { CreateAdminDto, UpdateAdminDto, CreateRoleDto, UpdateRoleDto } from './dto/admin.dto';
export declare class AdminService {
    private adminRepository;
    private roleRepository;
    private permissionRepository;
    private productRepository;
    private userRepository;
    private orderRepository;
    constructor(adminRepository: Repository<Admin>, roleRepository: Repository<Role>, permissionRepository: Repository<Permission>, productRepository: Repository<Product>, userRepository: Repository<User>, orderRepository: Repository<Order>);
    createAdmin(createAdminDto: CreateAdminDto): Promise<Admin>;
    findAllAdmins(): Promise<Admin[]>;
    findOneAdmin(id: number): Promise<Admin>;
    updateAdmin(id: number, updateAdminDto: UpdateAdminDto): Promise<Admin>;
    deleteAdmin(id: number): Promise<void>;
    createRole(createRoleDto: CreateRoleDto): Promise<Role>;
    findAllRoles(): Promise<Role[]>;
    findOneRole(id: number): Promise<Role>;
    updateRole(id: number, updateRoleDto: UpdateRoleDto): Promise<Role>;
    deleteRole(id: number): Promise<void>;
    getDashboardStats(): Promise<{
        stats: {
            totalProducts: number;
            totalCustomers: number;
            pendingOrders: number;
            totalOrders: number;
            monthlyRevenue: number;
        };
        recentOrders: {
            id: number;
            orderCode: string;
            customerName: string;
            totalAmount: number;
            status: OrderStatus;
            createdAt: Date;
        }[];
        topProducts: {
            id: number;
            name: string;
            imageUrl: string;
            price: number;
        }[];
    }>;
}
