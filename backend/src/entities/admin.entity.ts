import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Role } from './role.entity';

/**
 * ADMIN ENTITY - Đại diện cho quản trị viên hệ thống
 * Chức năng: Lưu trữ thông tin tài khoản, mật khẩu (đã hash), vai trò và lịch sử đăng nhập của admin.
 */
@Entity('admins')
export class Admin {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 255, unique: true })
    email: string;

    @Column({ length: 255 })
    passwordHash: string;

    @Column({ length: 100 })
    fullName: string;

    @Column({ length: 20, nullable: true })
    phone: string;

    @Column({ length: 500, nullable: true })
    avatarUrl: string;

    @Column({ name: 'role_id' })
    roleId: number;

    @ManyToOne(() => Role)
    @JoinColumn({ name: 'role_id' })
    role: Role;

    @Column({ default: true })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    lastLoginAt: Date;
}
