/**
 * VOUCHER CONTROLLER - API quản lý voucher/coupon
 * Chức năng: Admin CRUD voucher, User validate mã và xem danh sách voucher khả dụng.
 */
import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    Query,
    UseGuards,
    ParseIntPipe,
    Request,
} from '@nestjs/common';
import { VoucherService } from './voucher.service';
import { CreateVoucherDto, UpdateVoucherDto, ValidateVoucherDto, QueryVoucherDto } from './dto/voucher.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('vouchers')
export class VoucherController {
    constructor(private readonly voucherService: VoucherService) { }

    // ==================== ADMIN APIs ====================

    @Post()
    @UseGuards(JwtAuthGuard, AdminGuard)
    create(@Body() createVoucherDto: CreateVoucherDto) {
        return this.voucherService.create(createVoucherDto);
    }

    @Get('admin/list')
    @UseGuards(JwtAuthGuard, AdminGuard)
    findAll(@Query() query: QueryVoucherDto) {
        return this.voucherService.findAll(query);
    }

    @Get('admin/:id')
    @UseGuards(JwtAuthGuard, AdminGuard)
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.voucherService.findOne(id);
    }

    @Put('admin/:id')
    @UseGuards(JwtAuthGuard, AdminGuard)
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateVoucherDto: UpdateVoucherDto,
    ) {
        return this.voucherService.update(id, updateVoucherDto);
    }

    @Delete('admin/:id')
    @UseGuards(JwtAuthGuard, AdminGuard)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.voucherService.remove(id);
    }

    // ==================== USER APIs ====================

    @Post('validate')
    @UseGuards(JwtAuthGuard)
    validateVoucher(@Request() req, @Body() dto: ValidateVoucherDto) {
        return this.voucherService.validateVoucher(req.user.id, dto);
    }

    @Get('available')
    @UseGuards(JwtAuthGuard)
    getAvailableVouchers(@Request() req) {
        return this.voucherService.getAvailableVouchers(req.user.id);
    }
}
