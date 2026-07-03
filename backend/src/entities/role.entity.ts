import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from 'typeorm';
import { Permission } from './permission.entity';

/**
 * ROLE ENTITY - Vai trò của quản trị viên
 * Chức năng: Định nghĩa các vai trò (VD: Admin, Editor) và gán quyền hạn truy cập tương ứng.
 */
@Entity('roles')
export class Role {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 50, unique: true })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @OneToMany(() => Permission, (permission) => permission.role)
    permissions: Permission[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
