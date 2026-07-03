/**
 * JWT STRATEGY - Chiến lược xác thực Token
 * Chức năng: Giải mã và kiểm tra tính hợp lệ của JWT token từ header, trả về thông tin user/admin tương ứng.
 */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        private configService: ConfigService,
        private authService: AuthService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET'),
        });
    }

    async validate(payload: { sub: number; type: string }) {
        const user = await this.authService.validateUser(payload.sub, payload.type);
        if (!user) {
            throw new UnauthorizedException();
        }
        return { ...user, userType: payload.type };
    }
}
