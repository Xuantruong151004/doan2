import { VoucherService } from './voucher.service';
import { CreateVoucherDto, UpdateVoucherDto, ValidateVoucherDto, QueryVoucherDto } from './dto/voucher.dto';
export declare class VoucherController {
    private readonly voucherService;
    constructor(voucherService: VoucherService);
    create(createVoucherDto: CreateVoucherDto): Promise<import("../../entities").Voucher>;
    findAll(query: QueryVoucherDto): Promise<{
        data: import("../../entities").Voucher[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: number): Promise<import("../../entities").Voucher>;
    update(id: number, updateVoucherDto: UpdateVoucherDto): Promise<import("../../entities").Voucher>;
    remove(id: number): Promise<void>;
    validateVoucher(req: any, dto: ValidateVoucherDto): Promise<{
        valid: boolean;
        voucher: {
            id: number;
            code: string;
            name: string;
            type: import("../../entities").VoucherType;
            value: number;
        };
        discountAmount: number;
        message: string;
    }>;
    getAvailableVouchers(req: any): Promise<any[]>;
}
