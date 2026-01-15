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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = require("bcrypt");
const user_entity_1 = require("../../entities/user.entity");
const admin_entity_1 = require("../../entities/admin.entity");
let AuthService = class AuthService {
    constructor(userRepository, adminRepository, jwtService) {
        this.userRepository = userRepository;
        this.adminRepository = adminRepository;
        this.jwtService = jwtService;
    }
    async register(registerDto) {
        const { email, password, fullName, phone } = registerDto;
        const existingUser = await this.userRepository.findOne({ where: { email } });
        if (existingUser) {
            throw new common_1.ConflictException('Email already registered');
        }
        const passwordHash = await bcrypt.hash(password, 10);
        const user = this.userRepository.create({
            email,
            passwordHash,
            fullName,
            phone,
        });
        await this.userRepository.save(user);
        const token = this.generateToken(user.id, 'customer');
        return {
            message: 'Registration successful',
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
            },
            accessToken: token,
        };
    }
    async customerLogin(loginDto) {
        const { email, password } = loginDto;
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.isActive) {
            throw new common_1.UnauthorizedException('Account is disabled');
        }
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        user.lastLoginAt = new Date();
        await this.userRepository.save(user);
        const token = this.generateToken(user.id, 'customer');
        return {
            message: 'Login successful',
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                customerType: user.customerType,
                loyaltyPoints: user.loyaltyPoints,
            },
            accessToken: token,
        };
    }
    async adminLogin(loginDto) {
        const { email, password } = loginDto;
        const admin = await this.adminRepository.findOne({
            where: { email },
            relations: ['role', 'role.permissions'],
        });
        if (!admin) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!admin.isActive) {
            throw new common_1.UnauthorizedException('Account is disabled');
        }
        const isPasswordValid = await bcrypt.compare(password, admin.passwordHash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        admin.lastLoginAt = new Date();
        await this.adminRepository.save(admin);
        const token = this.generateToken(admin.id, 'admin');
        return {
            message: 'Login successful',
            admin: {
                id: admin.id,
                email: admin.email,
                fullName: admin.fullName,
                role: admin.role.name,
                permissions: admin.role.permissions.map((p) => `${p.resource}:${p.action}`),
            },
            accessToken: token,
        };
    }
    async validateUser(userId, type) {
        if (type === 'customer') {
            return this.userRepository.findOne({ where: { id: userId, isActive: true } });
        }
        else {
            return this.adminRepository.findOne({
                where: { id: userId, isActive: true },
                relations: ['role', 'role.permissions'],
            });
        }
    }
    generateToken(userId, type) {
        return this.jwtService.sign({
            sub: userId,
            type,
        });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(admin_entity_1.Admin)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map