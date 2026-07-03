/**
 * NOTIFICATION CONTROLLER - API thông báo
 * Chức năng: Lấy danh sách thông báo, đánh dấu đã đọc, đếm thông báo chưa đọc.
 */
import {
    Controller,
    Get,
    Patch,
    Param,
    Query,
    UseGuards,
    ParseIntPipe,
    Request,
} from '@nestjs/common';
import { NotificationService } from './notification.service';
import { QueryNotificationDto } from './dto/notification.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationController {
    constructor(private readonly notificationService: NotificationService) { }

    @Get()
    getNotifications(@Request() req, @Query() query: QueryNotificationDto) {
        const userType = req.user.type || 'customer';
        return this.notificationService.getNotifications(req.user.id, userType, query);
    }

    @Get('unread-count')
    getUnreadCount(@Request() req) {
        const userType = req.user.type || 'customer';
        return this.notificationService.getUnreadCount(req.user.id, userType);
    }

    @Patch(':id/read')
    markAsRead(
        @Param('id', ParseIntPipe) id: number,
        @Request() req,
    ) {
        return this.notificationService.markAsRead(id, req.user.id);
    }

    @Patch('read-all')
    markAllAsRead(@Request() req) {
        const userType = req.user.type || 'customer';
        return this.notificationService.markAllAsRead(req.user.id, userType);
    }
}
