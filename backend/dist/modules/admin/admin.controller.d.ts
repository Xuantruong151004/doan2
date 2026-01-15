import { AdminService } from './admin.service';
import { CreateAdminDto, UpdateAdminDto, CreateRoleDto, UpdateRoleDto } from './dto/admin.dto';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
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
            status: import("../../entities").OrderStatus;
            createdAt: Date;
        }[];
        topProducts: {
            id: number;
            name: string;
            imageUrl: string;
            price: number;
        }[];
    }>;
    createAdmin(createAdminDto: CreateAdminDto): Promise<import("../../entities").Admin>;
    findAllAdmins(): Promise<import("../../entities").Admin[]>;
    findOneAdmin(id: number): Promise<import("../../entities").Admin>;
    updateAdmin(id: number, updateAdminDto: UpdateAdminDto): Promise<import("../../entities").Admin>;
    deleteAdmin(id: number): Promise<void>;
    createRole(createRoleDto: CreateRoleDto): Promise<import("../../entities").Role>;
    findAllRoles(): Promise<import("../../entities").Role[]>;
    findOneRole(id: number): Promise<import("../../entities").Role>;
    updateRole(id: number, updateRoleDto: UpdateRoleDto): Promise<import("../../entities").Role>;
    deleteRole(id: number): Promise<void>;
}
