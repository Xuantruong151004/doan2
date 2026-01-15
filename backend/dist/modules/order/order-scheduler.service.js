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
var OrderSchedulerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderSchedulerService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("../../entities/order.entity");
let OrderSchedulerService = OrderSchedulerService_1 = class OrderSchedulerService {
    constructor(orderRepository) {
        this.orderRepository = orderRepository;
        this.logger = new common_1.Logger(OrderSchedulerService_1.name);
    }
    async handleOrderStatusProgression() {
        this.logger.log('Running order status auto-progression...');
        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
        const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
        const confirmedToProcessing = await this.orderRepository.update({
            status: order_entity_1.OrderStatus.CONFIRMED,
            updatedAt: (0, typeorm_2.LessThan)(oneDayAgo),
        }, { status: order_entity_1.OrderStatus.PROCESSING });
        if (confirmedToProcessing.affected > 0) {
            this.logger.log(`Updated ${confirmedToProcessing.affected} orders to PROCESSING`);
        }
        const processingToShipping = await this.orderRepository.update({
            status: order_entity_1.OrderStatus.PROCESSING,
            updatedAt: (0, typeorm_2.LessThan)(twoDaysAgo),
        }, {
            status: order_entity_1.OrderStatus.SHIPPING,
            shippedAt: now,
        });
        if (processingToShipping.affected > 0) {
            this.logger.log(`Updated ${processingToShipping.affected} orders to SHIPPING`);
        }
        const shippingToDelivered = await this.orderRepository.update({
            status: order_entity_1.OrderStatus.SHIPPING,
            updatedAt: (0, typeorm_2.LessThan)(threeDaysAgo),
        }, {
            status: order_entity_1.OrderStatus.DELIVERED,
            deliveredAt: now,
            paymentStatus: order_entity_1.PaymentStatus.PAID,
            paidAt: now,
        });
        if (shippingToDelivered.affected > 0) {
            this.logger.log(`Updated ${shippingToDelivered.affected} orders to DELIVERED`);
        }
        this.logger.log('Order status auto-progression completed');
    }
    async progressAllOrdersNow() {
        const now = new Date();
        await this.orderRepository.update({ status: order_entity_1.OrderStatus.CONFIRMED }, { status: order_entity_1.OrderStatus.PROCESSING });
        await this.orderRepository.update({ status: order_entity_1.OrderStatus.PROCESSING }, {
            status: order_entity_1.OrderStatus.SHIPPING,
            shippedAt: now,
        });
        await this.orderRepository.update({ status: order_entity_1.OrderStatus.SHIPPING }, {
            status: order_entity_1.OrderStatus.DELIVERED,
            deliveredAt: now,
            paymentStatus: order_entity_1.PaymentStatus.PAID,
            paidAt: now,
        });
        return { message: 'All orders have been progressed' };
    }
};
exports.OrderSchedulerService = OrderSchedulerService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_HOUR),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OrderSchedulerService.prototype, "handleOrderStatusProgression", null);
exports.OrderSchedulerService = OrderSchedulerService = OrderSchedulerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], OrderSchedulerService);
//# sourceMappingURL=order-scheduler.service.js.map