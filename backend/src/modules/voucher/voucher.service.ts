import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';

import { Voucher, VoucherType } from '../../entities/voucher.entity';
import { VoucherUsage } from '../../entities/voucher-usage.entity';
import { CreateVoucherDto, UpdateVoucherDto, ValidateVoucherDto, QueryVoucherDto } from './dto/voucher.dto';

/**
 * VOUCHER SERVICE - Logic xử lý voucher/coupon
 * Chức năng: Tạo, cập nhật, validate voucher, tính discount và ghi nhận sử dụng.
 */
@Injectable()
export class VoucherService {
    constructor(
        @InjectRepository(Voucher)
        private voucherRepository: Repository<Voucher>,
        @InjectRepository(VoucherUsage)
        private voucherUsageRepository: Repository<VoucherUsage>,
    ) { }

    // ==================== ADMIN APIs ====================

    async create(createVoucherDto: CreateVoucherDto): Promise<Voucher> {
        // Kiểm tra code trùng
        const existing = await this.voucherRepository.findOne({
            where: { code: createVoucherDto.code.toUpperCase() },
        });
        if (existing) {
            throw new BadRequestException(`Voucher code "${createVoucherDto.code}" already exists`);
        }

        const voucher = this.voucherRepository.create({
            ...createVoucherDto,
            code: createVoucherDto.code.toUpperCase(),
        });
        return this.voucherRepository.save(voucher);
    }

    async findAll(query: QueryVoucherDto) {
        const { page = 1, limit = 10, search, isActive, type } = query;

        const queryBuilder = this.voucherRepository.createQueryBuilder('voucher');

        if (search) {
            queryBuilder.andWhere(
                '(voucher.code LIKE :search OR voucher.name LIKE :search)',
                { search: `%${search}%` },
            );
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

    async findOne(id: number): Promise<Voucher> {
        const voucher = await this.voucherRepository.findOne({
            where: { id },
            relations: ['usages'],
        });

        if (!voucher) {
            throw new NotFoundException(`Voucher with ID ${id} not found`);
        }

        return voucher;
    }

    async update(id: number, updateVoucherDto: UpdateVoucherDto): Promise<Voucher> {
        const voucher = await this.findOne(id);
        Object.assign(voucher, updateVoucherDto);
        return this.voucherRepository.save(voucher);
    }

    async remove(id: number): Promise<void> {
        const voucher = await this.findOne(id);
        await this.voucherRepository.remove(voucher);
    }

    // ==================== USER APIs ====================

    /**
     * Validate mã voucher và tính discount
     */
    async validateVoucher(userId: number, dto: ValidateVoucherDto) {
        const voucher = await this.voucherRepository.findOne({
            where: { code: dto.code.toUpperCase() },
        });

        if (!voucher) {
            throw new BadRequestException('Mã voucher không tồn tại');
        }

        // Kiểm tra trạng thái
        if (!voucher.isActive) {
            throw new BadRequestException('Voucher đã bị vô hiệu hóa');
        }

        // Kiểm tra thời hạn
        const now = new Date();
        if (now < new Date(voucher.startDate)) {
            throw new BadRequestException('Voucher chưa đến thời hạn sử dụng');
        }
        if (now > new Date(voucher.endDate)) {
            throw new BadRequestException('Voucher đã hết hạn');
        }

        // Kiểm tra tổng lượt dùng
        if (voucher.usageLimit > 0 && voucher.usedCount >= voucher.usageLimit) {
            throw new BadRequestException('Voucher đã hết lượt sử dụng');
        }

        // Kiểm tra lượt dùng của user
        const userUsageCount = await this.voucherUsageRepository.count({
            where: { voucherId: voucher.id, userId },
        });
        if (userUsageCount >= voucher.userUsageLimit) {
            throw new BadRequestException('Bạn đã sử dụng hết lượt cho voucher này');
        }

        // Kiểm tra đơn hàng tối thiểu
        if (dto.orderAmount < Number(voucher.minOrderAmount)) {
            throw new BadRequestException(
                `Đơn hàng tối thiểu ${Number(voucher.minOrderAmount).toLocaleString('vi-VN')}đ để sử dụng voucher này`,
            );
        }

        // Kiểm tra danh mục/sản phẩm áp dụng
        if (voucher.applicableCategories && voucher.applicableCategories.length > 0 && dto.categoryIds) {
            const hasApplicable = dto.categoryIds.some(id => voucher.applicableCategories.includes(id));
            if (!hasApplicable) {
                throw new BadRequestException('Voucher không áp dụng cho danh mục sản phẩm trong đơn hàng');
            }
        }

        if (voucher.applicableProducts && voucher.applicableProducts.length > 0 && dto.productIds) {
            const hasApplicable = dto.productIds.some(id => voucher.applicableProducts.includes(id));
            if (!hasApplicable) {
                throw new BadRequestException('Voucher không áp dụng cho sản phẩm trong đơn hàng');
            }
        }

        // Tính discount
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

    /**
     * Lấy danh sách voucher khả dụng cho user
     */
    async getAvailableVouchers(userId: number) {
        const now = new Date();

        const vouchers = await this.voucherRepository
            .createQueryBuilder('voucher')
            .where('voucher.isActive = :isActive', { isActive: true })
            .andWhere('voucher.startDate <= :now', { now })
            .andWhere('voucher.endDate >= :now', { now })
            .andWhere('(voucher.usageLimit = 0 OR voucher.usedCount < voucher.usageLimit)')
            .orderBy('voucher.endDate', 'ASC')
            .getMany();

        // Lọc voucher mà user chưa dùng hết lượt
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

    // ==================== INTERNAL METHODS ====================

    /**
     * Áp dụng voucher cho đơn hàng (gọi từ OrderService)
     */
    async applyVoucher(userId: number, voucherCode: string, orderAmount: number, orderId: number): Promise<number> {
        const result = await this.validateVoucher(userId, {
            code: voucherCode,
            orderAmount,
        });

        const voucher = await this.voucherRepository.findOne({
            where: { code: voucherCode.toUpperCase() },
        });

        // Ghi nhận sử dụng
        const usage = this.voucherUsageRepository.create({
            voucherId: voucher.id,
            userId,
            orderId,
            discountAmount: result.discountAmount,
        });
        await this.voucherUsageRepository.save(usage);

        // Tăng usedCount
        voucher.usedCount += 1;
        await this.voucherRepository.save(voucher);

        return result.discountAmount;
    }

    /**
     * Hoàn lại voucher khi hủy đơn (gọi từ OrderService)
     */
    async revertVoucher(orderId: number): Promise<void> {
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

    /**
     * Tính số tiền giảm dựa trên loại voucher
     */
    private calculateDiscount(voucher: Voucher, orderAmount: number): number {
        let discount = 0;

        switch (voucher.type) {
            case VoucherType.PERCENTAGE:
                discount = (orderAmount * Number(voucher.value)) / 100;
                if (voucher.maxDiscountAmount && discount > Number(voucher.maxDiscountAmount)) {
                    discount = Number(voucher.maxDiscountAmount);
                }
                break;

            case VoucherType.FIXED_AMOUNT:
                discount = Number(voucher.value);
                break;

            case VoucherType.FREE_SHIPPING:
                // Trả về giá trị cố định, sẽ được áp dụng vào shipping fee
                discount = Number(voucher.value);
                break;
        }

        // Không giảm quá giá trị đơn hàng
        if (discount > orderAmount) {
            discount = orderAmount;
        }

        return Math.round(discount);
    }
}
