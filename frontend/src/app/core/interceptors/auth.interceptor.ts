import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthService);

    // Check if it's an admin route - use adminToken first, then fall back to customer token
    const adminToken = localStorage.getItem('adminToken');
    const customerToken = authService.getToken();

    // Use adminToken if available, otherwise use customer token
    const token = adminToken || customerToken;

    if (token) {
        req = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`,
            },
        });
    }

    return next(req);
};
