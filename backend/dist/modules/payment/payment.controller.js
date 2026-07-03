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
exports.PaymentController = void 0;
const common_1 = require("@nestjs/common");
const payment_service_1 = require("./payment.service");
const payment_dto_1 = require("./dto/payment.dto");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const payment_transaction_entity_1 = require("../../entities/payment-transaction.entity");
let PaymentController = class PaymentController {
    constructor(paymentService) {
        this.paymentService = paymentService;
    }
    createVnpayPayment(req, dto) {
        dto.provider = payment_transaction_entity_1.PaymentProvider.VNPAY;
        return this.paymentService.createVnpayPayment(req.user.id, dto);
    }
    handleVnpayReturn(query) {
        return this.paymentService.handleVnpayReturn(query);
    }
    handleVnpayIpn(query) {
        return this.paymentService.handleVnpayIpn(query);
    }
    createMomoPayment(req, dto) {
        dto.provider = payment_transaction_entity_1.PaymentProvider.MOMO;
        return this.paymentService.createMomoPayment(req.user.id, dto);
    }
    handleMomoCallback(body) {
        return this.paymentService.handleMomoCallback(body);
    }
    handleMomoIpn(body) {
        return this.paymentService.handleMomoIpn(body);
    }
    getTransactions(orderId) {
        return this.paymentService.getTransactionsByOrder(orderId);
    }
};
exports.PaymentController = PaymentController;
__decorate([
    (0, common_1.Post)('vnpay/create'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, payment_dto_1.CreatePaymentDto]),
    __metadata("design:returntype", void 0)
], PaymentController.prototype, "createVnpayPayment", null);
__decorate([
    (0, common_1.Get)('vnpay/return'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentController.prototype, "handleVnpayReturn", null);
__decorate([
    (0, common_1.Post)('vnpay/ipn'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentController.prototype, "handleVnpayIpn", null);
__decorate([
    (0, common_1.Post)('momo/create'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, payment_dto_1.CreatePaymentDto]),
    __metadata("design:returntype", void 0)
], PaymentController.prototype, "createMomoPayment", null);
__decorate([
    (0, common_1.Post)('momo/callback'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentController.prototype, "handleMomoCallback", null);
__decorate([
    (0, common_1.Post)('momo/ipn'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentController.prototype, "handleMomoIpn", null);
__decorate([
    (0, common_1.Get)('transactions/:orderId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('orderId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PaymentController.prototype, "getTransactions", null);
exports.PaymentController = PaymentController = __decorate([
    (0, common_1.Controller)('payment'),
    __metadata("design:paramtypes", [payment_service_1.PaymentService])
], PaymentController);
//# sourceMappingURL=payment.controller.js.map