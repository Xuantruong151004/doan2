import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
    {
        path: '',
        // Layout chính cho phần admin (có sidebar, header)
        loadComponent: () => import('./admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard', // Trang tổng quan
                loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
            },
            {
                path: 'products',  // Quản lý sản phẩm
                loadComponent: () => import('./product-management/product-management.component').then(m => m.ProductManagementComponent),
            },
            {
                path: 'orders',    // Quản lý đơn hàng
                loadComponent: () => import('./order-management/order-management.component').then(m => m.OrderManagementComponent),
            },
            {
                path: 'customers', // Quản lý khách hàng
                loadComponent: () => import('./customer-management/customer-management.component').then(m => m.CustomerManagementComponent),
            },
            {
                path: 'vouchers',  // Quản lý voucher
                loadComponent: () => import('./voucher-management/voucher-management.component').then(m => m.VoucherManagementComponent),
            },
            {
                path: 'reviews',   // Quản lý đánh giá
                loadComponent: () => import('./review-management/review-management.component').then(m => m.ReviewManagementComponent),
            },
            {
                path: 'admins',    // Quản lý Admin & Role
                loadComponent: () => import('./admin-management/admin-management.component').then(m => m.AdminManagementComponent),
            },
        ],
    },
    {
        path: 'login', // Trang đăng nhập admin (layout riêng)
        loadComponent: () => import('./admin-login/admin-login.component').then(m => m.AdminLoginComponent),
    },
];
