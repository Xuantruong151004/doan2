/**
 * PAYMENT CONTROLLER - API thanh toán online
 * Chức năng: Tạo URL thanh toán VNPay/MoMo, xử lý callback/IPN từ cổng thanh toán.
 */
import {
    Controller,
    Post,
    Get,
    Body,
    Query,
    UseGuards,
    Request,
    Param,
    ParseIntPipe,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/payment.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaymentProvider } from '../../entities/payment-transaction.entity';

@Controller('payment')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService) { }

    // ==================== VNPAY ====================

    @Post('vnpay/create')
    @UseGuards(JwtAuthGuard)
    createVnpayPayment(@Request() req, @Body() dto: CreatePaymentDto) {
        dto.provider = PaymentProvider.VNPAY;
        return this.paymentService.createVnpayPayment(req.user.id, dto);
    }

    @Get('vnpay/return')
    handleVnpayReturn(@Query() query: Record<string, string>) {
        return this.paymentService.handleVnpayReturn(query);
    }

    @Post('vnpay/ipn')
    handleVnpayIpn(@Query() query: Record<string, string>) {
        return this.paymentService.handleVnpayIpn(query);
    }

    // ==================== MOMO ====================

    @Post('momo/create')
    @UseGuards(JwtAuthGuard)
    createMomoPayment(@Request() req, @Body() dto: CreatePaymentDto) {
        dto.provider = PaymentProvider.MOMO;
        return this.paymentService.createMomoPayment(req.user.id, dto);
    }

    @Post('momo/callback')
    handleMomoCallback(@Body() body: Record<string, any>) {
        return this.paymentService.handleMomoCallback(body);
    }

    @Post('momo/ipn')
    handleMomoIpn(@Body() body: Record<string, any>) {
        return this.paymentService.handleMomoIpn(body);
    }

    // ==================== COMMON ====================

    @Get('transactions/:orderId')
    @UseGuards(JwtAuthGuard)
    getTransactions(@Param('orderId', ParseIntPipe) orderId: number) {
        return this.paymentService.getTransactionsByOrder(orderId);
    }
}
