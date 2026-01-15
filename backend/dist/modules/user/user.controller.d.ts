import { UserService } from './user.service';
import { UpdateUserDto } from './dto/user.dto';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    getProfile(req: any): Promise<import("../../entities").User>;
    updateProfile(req: any, updateDto: UpdateUserDto): Promise<import("../../entities").User>;
    findAll(): Promise<import("../../entities").User[]>;
    findOne(id: number): Promise<import("../../entities").User>;
    toggleActive(id: number): Promise<import("../../entities").User>;
}
