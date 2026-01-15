import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full',
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
            },
            {
                path: 'products',
                loadComponent: () => import('./product-management/product-management.component').then(m => m.ProductManagementComponent),
            },
            {
                path: 'orders',
                loadComponent: () => import('./order-management/order-management.component').then(m => m.OrderManagementComponent),
            },
            {
                path: 'customers',
                loadComponent: () => import('./customer-management/customer-management.component').then(m => m.CustomerManagementComponent),
            },
        ],
    },
    {
        path: 'login',
        loadComponent: () => import('./admin-login/admin-login.component').then(m => m.AdminLoginComponent),
    },
];
