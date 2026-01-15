import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-admin-layout',
    standalone: true,
    imports: [RouterOutlet, RouterLink, RouterLinkActive],
    template: `
    <div class="admin-layout">
      <!-- Sidebar -->
      <aside class="admin-sidebar">
        <div class="sidebar-header">
          <span class="logo">📱</span>
          <span class="title">PhoneShop</span>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/admin/dashboard" routerLinkActive="active" class="nav-item">
            <span class="material-icons">dashboard</span>
            <span>Dashboard</span>
          </a>
          <a routerLink="/admin/products" routerLinkActive="active" class="nav-item">
            <span class="material-icons">inventory_2</span>
            <span>Sản phẩm</span>
          </a>
          <a routerLink="/admin/orders" routerLinkActive="active" class="nav-item">
            <span class="material-icons">shopping_cart</span>
            <span>Đơn hàng</span>
          </a>
          <a routerLink="/admin/customers" routerLinkActive="active" class="nav-item">
            <span class="material-icons">people</span>
            <span>Khách hàng</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <button class="nav-item" (click)="logout()">
            <span class="material-icons">logout</span>
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="admin-main">
        <header class="admin-header">
          <h1>{{ getPageTitle() }}</h1>
          <div class="header-actions">
            <span class="admin-name">{{ getAdminName() }}</span>
          </div>
        </header>

        <div class="admin-content">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
    styles: [`
    .admin-layout {
      display: flex;
      min-height: 100vh;
      background: #f1f5f9;
    }

    .admin-sidebar {
      width: 260px;
      background: #0f172a;
      color: white;
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
    }

    .sidebar-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 24px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .logo {
      font-size: 28px;
    }

    .title {
      font-size: 20px;
      font-weight: 700;
    }

    .sidebar-nav {
      flex: 1;
      padding: 16px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      color: rgba(255,255,255,0.7);
      text-decoration: none;
      border-radius: 8px;
      margin-bottom: 4px;
      transition: all 0.2s;
      border: none;
      background: none;
      width: 100%;
      cursor: pointer;
      font-size: 14px;
    }

    .nav-item:hover {
      background: rgba(255,255,255,0.1);
      color: white;
    }

    .nav-item.active {
      background: #3b82f6;
      color: white;
    }

    .sidebar-footer {
      padding: 16px;
      border-top: 1px solid rgba(255,255,255,0.1);
    }

    .admin-main {
      flex: 1;
      margin-left: 260px;
    }

    .admin-header {
      background: white;
      padding: 20px 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .admin-header h1 {
      font-size: 24px;
      font-weight: 600;
    }

    .admin-name {
      font-weight: 500;
    }

    .admin-content {
      padding: 32px;
    }
  `]
})
export class AdminLayoutComponent {
    getPageTitle(): string {
        const path = window.location.pathname;
        if (path.includes('products')) return 'Quản lý sản phẩm';
        if (path.includes('orders')) return 'Quản lý đơn hàng';
        if (path.includes('customers')) return 'Quản lý khách hàng';
        return 'Dashboard';
    }

    getAdminName(): string {
        const admin = localStorage.getItem('adminUser');
        if (admin) {
            return JSON.parse(admin).fullName;
        }
        return 'Admin';
    }

    logout(): void {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        window.location.href = '/admin/login';
    }
}
