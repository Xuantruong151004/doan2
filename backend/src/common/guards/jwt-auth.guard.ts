/**
 * JWT AUTH GUARD - Bảo vệ tài nguyên bằng JWT Token
 * Chức năng: Kích hoạt cơ chế kiểm tra token tự động thông qua Passport JWT Strategy.
 */
import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        return super.canActivate(context);
    }
}
