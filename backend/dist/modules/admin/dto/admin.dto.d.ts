export declare class PermissionDto {
    resource: string;
    action: string;
}
export declare class CreateAdminDto {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
    roleId: number;
}
export declare class UpdateAdminDto {
    fullName?: string;
    phone?: string;
    avatarUrl?: string;
    roleId?: number;
    password?: string;
    isActive?: boolean;
}
export declare class CreateRoleDto {
    name: string;
    description?: string;
    permissions?: PermissionDto[];
}
export declare class UpdateRoleDto {
    name?: string;
    description?: string;
    permissions?: PermissionDto[];
}
