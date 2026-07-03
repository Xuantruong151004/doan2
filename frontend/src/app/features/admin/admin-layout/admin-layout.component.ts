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
          <div class="nav-group">
            <span class="nav-group-label">Tổng quan</span>
            <a routerLink="/admin/dashboard" routerLinkActive="active" class="nav-item">
              <span class="material-icons">dashboard</span>
              <span>Dashboard</span>
            </a>
          </div>
          <div class="nav-group">
            <span class="nav-group-label">Quản lý</span>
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
            <a routerLink="/admin/vouchers" routerLinkActive="active" class="nav-item">
              <span class="material-icons">local_offer</span>
              <span>Voucher</span>
            </a>
            <a routerLink="/admin/reviews" routerLinkActive="active" class="nav-item">
              <span class="material-icons">rate_review</span>
              <span>Đánh giá</span>
            </a>
          </div>
          <div class="nav-group">
            <span class="nav-group-label">Hệ thống</span>
            <a routerLink="/admin/admins" routerLinkActive="active" class="nav-item">
              <span class="material-icons">admin_panel_settings</span>
              <span>Admin & Role</span>
            </a>
          </div>
        </nav>

        <div class="sidebar-footer">
          <div class="admin-profile">
            <div class="admin-avatar">{{ getAdminInitials() }}</div>
            <div class="admin-info">
              <span class="admin-fullname">{{ getAdminName() }}</span>
              <span class="admin-role">Quản trị viên</span>
            </div>
          </div>
          <button class="nav-item logout-btn" (click)="logout()">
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
            <a routerLink="/" class="header-link" target="_blank">
              <span class="material-icons">open_in_new</span>
              Xem trang chủ
            </a>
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
      overflow-y: auto;
    }

    .sidebar-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 24px 20px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }

    .logo { font-size: 28px; }
    .title { font-size: 20px; font-weight: 700; }

    .sidebar-nav {
      flex: 1;
      padding: 16px 12px;
      overflow-y: auto;
    }

    .nav-group {
      margin-bottom: 20px;
    }

    .nav-group-label {
      display: block;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: rgba(255,255,255,0.35);
      padding: 0 12px;
      margin-bottom: 6px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 11px 12px;
      color: rgba(255,255,255,0.65);
      text-decoration: none;
      border-radius: 8px;
      margin-bottom: 2px;
      transition: all 0.2s;
      border: none;
      background: none;
      width: 100%;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
    }

    .nav-item .material-icons { font-size: 20px; }

    .nav-item:hover {
      background: rgba(255,255,255,0.08);
      color: white;
    }

    .nav-item.active {
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      color: white;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.35);
    }

    .sidebar-footer {
      padding: 16px 12px;
      border-top: 1px solid rgba(255,255,255,0.08);
    }

    .admin-profile {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      margin-bottom: 8px;
      background: rgba(255,255,255,0.05);
      border-radius: 10px;
    }

    .admin-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 14px;
      flex-shrink: 0;
    }

    .admin-fullname {
      display: block;
      font-size: 13px;
      font-weight: 600;
      color: white;
    }

    .admin-role {
      font-size: 11px;
      color: rgba(255,255,255,0.45);
    }

    .logout-btn {
      color: rgba(255,255,255,0.5);
    }

    .logout-btn:hover {
      background: rgba(239, 68, 68, 0.15);
      color: #f87171;
    }

    .admin-main {
      flex: 1;
      margin-left: 260px;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .admin-header {
      background: white;
      padding: 18px 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .admin-header h1 {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
    }

    .header-link {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      color: var(--primary);
      font-weight: 500;
    }

    .header-link .material-icons { font-size: 16px; }

    .admin-content {
      padding: 32px;
      flex: 1;
    }
  `]
})
/**
 * ADMIN LAYOUT COMPONENT - Layout quản trị
 * Chức năng: Sidebar menu, header, xử lý logout admin
 */
export class AdminLayoutComponent {
  getPageTitle(): string {
    const path = window.location.pathname;
    if (path.includes('products')) return 'Quản lý sản phẩm';
    if (path.includes('orders')) return 'Quản lý đơn hàng';
    if (path.includes('customers')) return 'Quản lý khách hàng';
    if (path.includes('vouchers')) return 'Quản lý voucher';
    if (path.includes('reviews')) return 'Quản lý đánh giá';
    if (path.includes('admins')) return 'Quản lý Admin & Phân quyền';
    return 'Dashboard';
  }

  getAdminName(): string {
    const admin = localStorage.getItem('adminUser');
    if (admin) {
      try { return JSON.parse(admin).fullName || 'Admin'; } catch { return 'Admin'; }
    }
    return 'Admin';
  }

  getAdminInitials(): string {
    const name = this.getAdminName();
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }

  logout(): void {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.href = '/admin/login';
  }
}
