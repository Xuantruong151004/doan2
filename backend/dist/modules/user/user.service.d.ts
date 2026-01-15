import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { UpdateUserDto } from './dto/user.dto';
export declare class UserService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    findAll(): Promise<User[]>;
    findOne(id: number): Promise<User>;
    getProfile(id: number): Promise<User>;
    updateProfile(id: number, updateDto: UpdateUserDto): Promise<User>;
    toggleActive(id: number): Promise<User>;
}
