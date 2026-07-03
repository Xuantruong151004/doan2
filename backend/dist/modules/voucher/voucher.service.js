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
exports.VoucherService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const voucher_entity_1 = require("../../entities/voucher.entity");
const voucher_usage_entity_1 = require("../../entities/voucher-usage.entity");
let VoucherService = class VoucherService {
    constructor(voucherRepository, voucherUsageRepository) {
        this.voucherRepository = voucherRepository;
        this.voucherUsageRepository = voucherUsageRepository;
    }
    async create(createVoucherDto) {
        const existing = await this.voucherRepository.findOne({
            where: { code: createVoucherDto.code.toUpperCase() },
        });
        if (existing) {
            throw new common_1.BadRequestException(`Voucher code "${createVoucherDto.code}" already exists`);
        }
        const voucher = this.voucherRepository.create({
            ...createVoucherDto,
            code: createVoucherDto.code.toUpperCase(),
        });
        return this.voucherRepository.save(voucher);
    }
    async findAll(query) {
        const { page = 1, limit = 10, search, isActive, type } = query;
        const queryBuilder = this.voucherRepository.createQueryBuilder('voucher');
        if (search) {
            queryBuilder.andWhere('(voucher.code LIKE :search OR voucher.name LIKE :search)', { search: `%${search}%` });
        }
        if (isActive !== undefined) {
            queryBuilder.andWhere('voucher.isActive = :isActive', { isActive });
        }
        if (type) {
            queryBuilder.andWhere('voucher.type = :type', { type });
        }
        queryBuilder
            .orderBy('voucher.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        const [data, total] = await queryBuilder.getManyAndCount();
        return {
            data,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(id) {
        const voucher = await this.voucherRepository.findOne({
            where: { id },
            relations: ['usages'],
        });
        if (!voucher) {
            throw new common_1.NotFoundException(`Voucher with ID ${id} not found`);
        }
        return voucher;
    }
    async update(id, updateVoucherDto) {
        const voucher = await this.findOne(id);
        Object.assign(voucher, updateVoucherDto);
        return this.voucherRepository.save(voucher);
    }
    async remove(id) {
        const voucher = await this.findOne(id);
        await this.voucherRepository.remove(voucher);
    }
    async validateVoucher(userId, dto) {
        const voucher = await this.voucherRepository.findOne({
            where: { code: dto.code.toUpperCase() },
        });
        if (!voucher) {
            throw new common_1.BadRequestException('Mã voucher không tồn tại');
        }
        if (!voucher.isActive) {
            throw new common_1.BadRequestException('Voucher đã bị vô hiệu hóa');
        }
        const now = new Date();
        if (now < new Date(voucher.startDate)) {
            throw new common_1.BadRequestException('Voucher chưa đến thời hạn sử dụng');
        }
        if (now > new Date(voucher.endDate)) {
            throw new common_1.BadRequestException('Voucher đã hết hạn');
        }
        if (voucher.usageLimit > 0 && voucher.usedCount >= voucher.usageLimit) {
            throw new common_1.BadRequestException('Voucher đã hết lượt sử dụng');
        }
        const userUsageCount = await this.voucherUsageRepository.count({
            where: { voucherId: voucher.id, userId },
        });
        if (userUsageCount >= voucher.userUsageLimit) {
            throw new common_1.BadRequestException('Bạn đã sử dụng hết lượt cho voucher này');
        }
        if (dto.orderAmount < Number(voucher.minOrderAmount)) {
            throw new common_1.BadRequestException(`Đơn hàng tối thiểu ${Number(voucher.minOrderAmount).toLocaleString('vi-VN')}đ để sử dụng voucher này`);
        }
        if (voucher.applicableCategories && voucher.applicableCategories.length > 0 && dto.categoryIds) {
            const hasApplicable = dto.categoryIds.some(id => voucher.applicableCategories.includes(id));
            if (!hasApplicable) {
                throw new common_1.BadRequestException('Voucher không áp dụng cho danh mục sản phẩm trong đơn hàng');
            }
        }
        if (voucher.applicableProducts && voucher.applicableProducts.length > 0 && dto.productIds) {
            const hasApplicable = dto.productIds.some(id => voucher.applicableProducts.includes(id));
            if (!hasApplicable) {
                throw new common_1.BadRequestException('Voucher không áp dụng cho sản phẩm trong đơn hàng');
            }
        }
        const discountAmount = this.calculateDiscount(voucher, dto.orderAmount);
        return {
            valid: true,
            voucher: {
                id: voucher.id,
                code: voucher.code,
                name: voucher.name,
                type: voucher.type,
                value: voucher.value,
            },
            discountAmount,
            message: `Áp dụng voucher thành công! Giảm ${discountAmount.toLocaleString('vi-VN')}đ`,
        };
    }
    async getAvailableVouchers(userId) {
        const now = new Date();
        const vouchers = await this.voucherRepository
            .createQueryBuilder('voucher')
            .where('voucher.isActive = :isActive', { isActive: true })
            .andWhere('voucher.startDate <= :now', { now })
            .andWhere('voucher.endDate >= :now', { now })
            .andWhere('(voucher.usageLimit = 0 OR voucher.usedCount < voucher.usageLimit)')
            .orderBy('voucher.endDate', 'ASC')
            .getMany();
        const availableVouchers = [];
        for (const voucher of vouchers) {
            const userUsageCount = await this.voucherUsageRepository.count({
                where: { voucherId: voucher.id, userId },
            });
            if (userUsageCount < voucher.userUsageLimit) {
                availableVouchers.push({
                    ...voucher,
                    userRemainingUsage: voucher.userUsageLimit - userUsageCount,
                });
            }
        }
        return availableVouchers;
    }
    async applyVoucher(userId, voucherCode, orderAmount, orderId) {
        const result = await this.validateVoucher(userId, {
            code: voucherCode,
            orderAmount,
        });
        const voucher = await this.voucherRepository.findOne({
            where: { code: voucherCode.toUpperCase() },
        });
        const usage = this.voucherUsageRepository.create({
            voucherId: voucher.id,
            userId,
            orderId,
            discountAmount: result.discountAmount,
        });
        await this.voucherUsageRepository.save(usage);
        voucher.usedCount += 1;
        await this.voucherRepository.save(voucher);
        return result.discountAmount;
    }
    async revertVoucher(orderId) {
        const usage = await this.voucherUsageRepository.findOne({
            where: { orderId },
        });
        if (usage) {
            const voucher = await this.voucherRepository.findOne({
                where: { id: usage.voucherId },
            });
            if (voucher && voucher.usedCount > 0) {
                voucher.usedCount -= 1;
                await this.voucherRepository.save(voucher);
            }
            await this.voucherUsageRepository.remove(usage);
        }
    }
    calculateDiscount(voucher, orderAmount) {
        let discount = 0;
        switch (voucher.type) {
            case voucher_entity_1.VoucherType.PERCENTAGE:
                discount = (orderAmount * Number(voucher.value)) / 100;
                if (voucher.maxDiscountAmount && discount > Number(voucher.maxDiscountAmount)) {
                    discount = Number(voucher.maxDiscountAmount);
                }
                break;
            case voucher_entity_1.VoucherType.FIXED_AMOUNT:
                discount = Number(voucher.value);
                break;
            case voucher_entity_1.VoucherType.FREE_SHIPPING:
                discount = Number(voucher.value);
                break;
        }
        if (discount > orderAmount) {
            discount = orderAmount;
        }
        return Math.round(discount);
    }
};
exports.VoucherService = VoucherService;
exports.VoucherService = VoucherService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(voucher_entity_1.Voucher)),
    __param(1, (0, typeorm_1.InjectRepository)(voucher_usage_entity_1.VoucherUsage)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], VoucherService);
//# sourceMappingURL=voucher.service.js.map