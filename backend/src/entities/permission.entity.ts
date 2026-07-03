import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Role } from './role.entity';

/**
 * PERMISSION ENTITY - Quyền hạn truy cập
 * Chức năng: Định nghĩa chi tiết các hành động (Action) trên từng tài nguyên (Resource).
 */
@Entity('permissions')
export class Permission {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'role_id' })
    roleId: number;

    @ManyToOne(() => Role, (role) => role.permissions)
    @JoinColumn({ name: 'role_id' })
    role: Role;

    @Column({ length: 50 })
    resource: string;

    @Column({ length: 50 })
    action: string;
}
