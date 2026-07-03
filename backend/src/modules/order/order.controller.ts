/**
 * ORDER CONTROLLER - API xử lý đơn hàng
 * Chức năng: Đặt hàng, theo dõi đơn hàng của user và các API quản lý, cập nhật trạng thái đơn (Admin).
 */
import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    UseGuards,
    ParseIntPipe,
    Query,
    Request,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderSchedulerService } from './order-scheduler.service';
import { CreateOrderDto, UpdateOrderStatusDto, QueryOrderDto } from './dto/order.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('orders')
export class OrderController {
    constructor(
        private readonly orderService: OrderService,
        private readonly orderSchedulerService: OrderSchedulerService,
    ) { }

    // Customer endpoints
    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Request() req, @Body() createOrderDto: CreateOrderDto) {
        return this.orderService.create(req.user.id, createOrderDto);
    }

    @Get('my-orders')
    @UseGuards(JwtAuthGuard)
    getMyOrders(@Request() req) {
        return this.orderService.findByUser(req.user.id);
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard)
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.orderService.findOne(id);
    }

    @Patch(':id/cancel')
    @UseGuards(JwtAuthGuard)
    cancelOrder(@Param('id', ParseIntPipe) id: number, @Request() req) {
        return this.orderService.cancelOrder(id, req.user.id);
    }

    // Admin endpoints
    @Get()
    @UseGuards(JwtAuthGuard, AdminGuard)
    findAll(@Query() query: QueryOrderDto) {
        return this.orderService.findAll(query);
    }

    @Patch(':id/status')
    @UseGuards(JwtAuthGuard, AdminGuard)
    updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateDto: UpdateOrderStatusDto,
    ) {
        return this.orderService.updateStatus(id, updateDto);
    }

    // Trigger auto-progression manually (Admin only)
    @Post('trigger-auto-progress')
    @UseGuards(JwtAuthGuard, AdminGuard)
    triggerAutoProgress() {
        return this.orderSchedulerService.handleOrderStatusProgression();
    }

    // Progress all orders immediately (for testing)
    @Post('progress-all-now')
    @UseGuards(JwtAuthGuard, AdminGuard)
    progressAllNow() {
        return this.orderSchedulerService.progressAllOrdersNow();
    }
}

