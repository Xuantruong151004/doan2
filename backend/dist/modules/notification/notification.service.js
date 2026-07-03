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
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const notification_entity_1 = require("../../entities/notification.entity");
const notification_gateway_1 = require("./notification.gateway");
let NotificationService = class NotificationService {
    constructor(notificationRepository, notificationGateway) {
        this.notificationRepository = notificationRepository;
        this.notificationGateway = notificationGateway;
    }
    async notifyCustomer(userId, type, title, message, data) {
        const notification = await this.createNotification(userId, notification_entity_1.NotificationUserType.CUSTOMER, type, title, message, data);
        this.notificationGateway.sendToUser(userId, 'customer', 'notification', {
            id: notification.id,
            type: notification.type,
            title: notification.title,
            message: notification.message,
            data: notification.data,
            createdAt: notification.createdAt,
        });
        return notification;
    }
    async notifyAdmin(type, title, message, data) {
        const notification = await this.createNotification(null, notification_entity_1.NotificationUserType.ADMIN, type, title, message, data);
        this.notificationGateway.sendToAllAdmins('notification', {
            id: notification.id,
            type: notification.type,
            title: notification.title,
            message: notification.message,
            data: notification.data,
            createdAt: notification.createdAt,
        });
        return notification;
    }
    async getNotifications(userId, userType, query) {
        const { page = 1, limit = 20, type } = query;
        const where = { userType };
        if (userType === 'customer') {
            where.userId = userId;
        }
        if (type) {
            where.type = type;
        }
        const [data, total] = await this.notificationRepository.findAndCount({
            where,
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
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
    async markAsRead(id, userId) {
        const notification = await this.notificationRepository.findOne({
            where: { id },
        });
        if (notification) {
            notification.isRead = true;
            notification.readAt = new Date();
            return this.notificationRepository.save(notification);
        }
        return notification;
    }
    async markAllAsRead(userId, userType) {
        const where = { isRead: false, userType };
        if (userType === 'customer') {
            where.userId = userId;
        }
        await this.notificationRepository.update(where, {
            isRead: true,
            readAt: new Date(),
        });
    }
    async getUnreadCount(userId, userType) {
        const where = { isRead: false, userType };
        if (userType === 'customer') {
            where.userId = userId;
        }
        const count = await this.notificationRepository.count({ where });
        return { count };
    }
    async createNotification(userId, userType, type, title, message, data) {
        const notification = this.notificationRepository.create({
            userId,
            userType,
            type,
            title,
            message,
            data,
        });
        return this.notificationRepository.save(notification);
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(notification_entity_1.Notification)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        notification_gateway_1.NotificationGateway])
], NotificationService);
//# sourceMappingURL=notification.service.js.map