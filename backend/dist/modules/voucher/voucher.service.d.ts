import { Repository } from 'typeorm';
import { Voucher, VoucherType } from '../../entities/voucher.entity';
import { VoucherUsage } from '../../entities/voucher-usage.entity';
import { CreateVoucherDto, UpdateVoucherDto, ValidateVoucherDto, QueryVoucherDto } from './dto/voucher.dto';
export declare class VoucherService {
    private voucherRepository;
    private voucherUsageRepository;
    constructor(voucherRepository: Repository<Voucher>, voucherUsageRepository: Repository<VoucherUsage>);
    create(createVoucherDto: CreateVoucherDto): Promise<Voucher>;
    findAll(query: QueryVoucherDto): Promise<{
        data: Voucher[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: number): Promise<Voucher>;
    update(id: number, updateVoucherDto: UpdateVoucherDto): Promise<Voucher>;
    remove(id: number): Promise<void>;
    validateVoucher(userId: number, dto: ValidateVoucherDto): Promise<{
        valid: boolean;
        voucher: {
            id: number;
            code: string;
            name: string;
            type: VoucherType;
            value: number;
        };
        discountAmount: number;
        message: string;
    }>;
    getAvailableVouchers(userId: number): Promise<any[]>;
    applyVoucher(userId: number, voucherCode: string, orderAmount: number, orderId: number): Promise<number>;
    revertVoucher(orderId: number): Promise<void>;
    private calculateDiscount;
}
