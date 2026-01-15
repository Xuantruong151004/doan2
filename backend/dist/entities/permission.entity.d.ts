import { Role } from './role.entity';
export declare class Permission {
    id: number;
    roleId: number;
    role: Role;
    resource: string;
    action: string;
}
