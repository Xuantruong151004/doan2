/**
 * ADMIN GUARD - Phân quyền Admin
 * Chức năng: Kiểm tra xem người dùng đã đăng nhập có phải là Admin hay không để cho phép truy cập.
 */
import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';

@Injectable()
export class AdminGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        if (!user || user.userType !== 'admin') {
            throw new ForbiddenException('Admin access required');
        }

        return true;
    }
}
