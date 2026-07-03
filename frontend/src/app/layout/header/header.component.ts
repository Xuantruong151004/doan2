import { Component, HostListener, ElementRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { NotificationService } from '../../core/services/notification.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, DatePipe, FormsModule],
  template: `
    <header class="header">
      <!-- Top Bar -->
      <div class="top-bar">
        <div class="container top-bar-content">
          <div class="top-bar-left">
            <span>Chào mừng đến với hệ thống PhoneShop</span>
          </div>

        </div>
      </div>

      <!-- Main Header -->
      <div class="main-header">
        <div class="container main-header-content">
          <!-- Logo -->
          <a routerLink="/" class="logo">
            <span class="logo-text">Phone<span class="logo-highlight">Shop</span></span>
          </a>

          <!-- Search Bar -->
          <div class="search-container">
            <div class="search-box">
              <span class="material-icons search-icon">search</span>
              <input type="text" placeholder="Tìm sản phẩm mong muốn..." [(ngModel)]="searchQuery" (keyup.enter)="onSearch()">
              <button class="search-btn" (click)="onSearch()">Tìm kiếm</button>
            </div>
          </div>

          <!-- Actions -->
          <div class="header-actions">
            <!-- Notifications -->
            @if (authService.isLoggedIn() && !isAdminLoggedIn()) {
              <div class="notification-wrapper">
                <button class="icon-btn glass-btn" (click)="toggleNotifications($event)">
                  <span class="material-icons" [class.bell-ringing]="notificationService.hasUnread()">notifications</span>
                  <span class="action-text">Thông báo</span>
                  @if (notificationService.hasUnread()) {
                    <span class="badge badge-danger">{{ notificationService.unreadCount() }}</span>
                  }
                </button>
                
                <!-- Dropdown -->
                @if (showNotifications) {
                  <div class="notification-dropdown">
                    <div class="noti-header">
                      <h3>Thông báo</h3>
                      @if (notificationService.hasUnread()) {
                        <button class="mark-all-btn" (click)="markAllAsRead()">Đánh dấu đã đọc</button>
                      }
                    </div>
                    
                    <div class="noti-list">
                      @if (notificationService.items().length > 0) {
                        @for (item of notificationService.items(); track item.id) {
                          <div class="noti-item" [class.unread]="!item.isRead" (click)="handleNotificationClick(item)">
                            <div class="noti-icon">
                              @switch (item.type) {
                                @case ('order_status_changed') { <span class="material-icons text-primary">local_shipping</span> }
                                @case ('payment_received') { <span class="material-icons text-success">payments</span> }
                                @case ('low_stock') { <span class="material-icons text-warning">inventory</span> }
                                @case ('new_order') { <span class="material-icons text-primary">shopping_bag</span> }
                                @case ('system') { <span class="material-icons text-danger">campaign</span> }
                                @default { <span class="material-icons text-info">notifications</span> }
                              }
                            </div>
                            <div class="noti-content">
                              <h4>{{ item.title }}</h4>
                              <p>{{ item.message }}</p>
                              <span class="noti-time">{{ item.createdAt | date:'HH:mm dd/MM/yyyy' }}</span>
                            </div>
                            @if (!item.isRead) {
                              <div class="noti-dot"></div>
                            }
                          </div>
                        }
                      } @else {
                        <div class="noti-empty">
                          <span class="material-icons">notifications_none</span>
                          <p>Chưa có thông báo nào</p>
                        </div>
                      }
                    </div>
                  </div>
                }
              </div>
            }

            <!-- Wishlist -->
            @if (authService.isLoggedIn() && !isAdminLoggedIn()) {
              <a routerLink="/wishlist" class="icon-btn glass-btn" title="Sản phẩm yêu thích">
                <span class="material-icons">favorite</span>
                <span class="action-text">Yêu thích</span>
                @if (wishlistService.count() > 0) {
                  <span class="badge badge-danger">{{ wishlistService.count() }}</span>
                }
              </a>
            }

            <!-- Cart -->
            <a routerLink="/cart" class="icon-btn glass-btn">
              <span class="material-icons">shopping_bag</span>
              <span class="action-text">Giỏ hàng</span>
              @if (authService.isLoggedIn() && cartService.itemCount() > 0) {
                <span class="badge badge-danger">{{ cartService.itemCount() }}</span>
              }
            </a>

            <!-- Auth - Check both customer and admin -->
            @if (isAdminLoggedIn()) {
              <div class="user-menu">
                <a routerLink="/admin/dashboard" class="user-btn admin-user">
                  <span class="material-icons">admin_panel_settings</span>
                  <span class="user-name">{{ getAdminName() }}</span>
                </a>
                <button class="btn btn-sm glass-btn-outline" (click)="logoutAdmin()">
                  Đăng xuất
                </button>
              </div>
            } @else if (authService.isLoggedIn()) {
              <div class="user-menu">
                <a routerLink="/account" class="user-btn">
                  <span class="material-icons">person</span>
                  <span class="user-name">{{ authService.user()?.fullName }}</span>
                </a>
                <button class="btn btn-sm glass-btn-outline" (click)="authService.logout()">
                  Đăng xuất
                </button>
              </div>
            } @else {
              <div class="auth-btns">
                <a routerLink="/login" class="btn btn-sm glass-btn-outline">Đăng nhập</a>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Bottom Navigation -->
      <div class="bottom-nav">
        <div class="container nav-content">
          <div class="category-menu-wrapper" (mouseenter)="showCategories=true" (mouseleave)="showCategories=false">
            <button class="category-btn">
              <span class="material-icons">menu</span>
              Danh mục sản phẩm
            </button>
            
            @if (showCategories) {
              <div class="mega-menu">
                <ul>
                  <li><a routerLink="/products" [queryParams]="{categoryId: 1}"><span class="material-icons">smartphone</span> Điện thoại</a></li>
                </ul>
              </div>
            }
          </div>
          
          <nav class="nav-links">
            <span class="hot-badge">Sản phẩm HOT:</span>
            <a routerLink="/products" [queryParams]="{search: 'S24 Ultra'}">S24 Ultra</a>
            <a routerLink="/products" [queryParams]="{search: 'iPhone 16'}">iPhone 16</a>
            <a routerLink="/products" [queryParams]="{search: 'iPhone 15'}">iPhone 15</a>
            <a routerLink="/products" [queryParams]="{search: 'Redmi Note 13'}">Redmi Note 13</a>
            <a routerLink="/products" [queryParams]="{search: 'Find X7'}">Find X7</a>
          </nav>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: relative;
      z-index: 1000;
      width: 100%;
    }

    /* Top Bar */
    .top-bar {
      background: #0f172a;
      color: #94a3b8;
      font-size: 13px;
      padding: 6px 0;
    }

    .top-bar-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .top-bar-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    
    .top-bar-right a, .hotline {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #cbd5e1;
      text-decoration: none;
      transition: color 0.2s;
    }

    .top-bar-right a:hover {
      color: white;
    }
    
    .hotline .material-icons {
      font-size: 16px;
      color: var(--primary);
    }

    /* Main Header */
    .main-header {
      background: linear-gradient(90deg, #f05123 0%, #ff7e5a 100%);
      padding: 16px 0;
      color: white;
      box-shadow: 0 4px 20px rgba(240, 81, 35, 0.15);
    }

    .main-header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 30px;
    }

    /* Logo */
    .logo {
      display: flex;
      align-items: center;
      text-decoration: none;
    }

    .logo-text {
      font-size: 32px;
      font-weight: 800;
      color: white;
      letter-spacing: -1px;
    }
    
    .logo-highlight {
      color: #0f172a;
      background: white;
      padding: 0 6px;
      border-radius: 8px;
      margin-left: 4px;
    }

    /* Search Bar */
    .search-container {
      flex: 1;
      max-width: 600px;
    }

    .search-box {
      display: flex;
      align-items: center;
      background: white;
      border-radius: 8px;
      padding: 4px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }

    .search-icon {
      color: #94a3b8;
      padding: 0 12px;
    }

    .search-box input {
      flex: 1;
      border: none;
      outline: none;
      padding: 12px 0;
      font-size: 15px;
      background: transparent;
      color: #0f172a;
    }

    .search-btn {
      background: linear-gradient(135deg, #0f172a 0%, #334155 100%);
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .search-btn:hover {
      background: #0f172a;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }

    /* Actions */
    .header-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .glass-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: transparent;
      color: white;
      border: none;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 8px;
      transition: all 0.2s;
      text-decoration: none;
      gap: 4px;
    }

    .glass-btn:hover {
      background: rgba(255, 255, 255, 0.15);
    }

    .glass-btn .material-icons {
      font-size: 24px;
    }

    .action-text {
      font-size: 12px;
      font-weight: 500;
    }

    .glass-btn-outline {
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.3);
      color: white;
    }
    
    .glass-btn-outline:hover {
      background: rgba(255,255,255,0.2);
      color: white;
    }

    .user-menu {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .user-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      color: white;
      text-decoration: none;
    }

    .user-name {
      font-weight: 600;
      font-size: 14px;
    }

    /* Badge Overrides for Header */
    .header-actions .badge {
      position: absolute;
      top: -2px;
      right: 4px;
      background: #0f172a;
      border: 2px solid #f05123;
    }

    /* Bottom Navigation */
    .bottom-nav {
      background: white;
      border-bottom: 1px solid var(--border-color);
      box-shadow: 0 4px 10px rgba(0,0,0,0.02);
    }

    .nav-content {
      display: flex;
      align-items: center;
    }

    .category-menu-wrapper {
      position: relative;
    }

    .category-btn {
      display: flex;
      align-items: center;
      gap: 12px;
      background: #e11d48;
      color: white;
      border: none;
      padding: 14px 24px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      min-width: 260px;
    }
    
    .category-btn .material-icons {
      font-size: 22px;
    }

    .mega-menu {
      position: absolute;
      top: 100%;
      left: 0;
      width: 260px;
      background: white;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      border-radius: 0 0 8px 8px;
      border: 1px solid var(--border-color);
      border-top: none;
      overflow: hidden;
    }

    .mega-menu ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .mega-menu li a {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 20px;
      color: var(--text-primary);
      text-decoration: none;
      font-weight: 500;
      transition: all 0.2s;
      border-bottom: 1px solid #f1f5f9;
    }
    
    .mega-menu li:last-child a {
      border-bottom: none;
    }

    .mega-menu li a:hover {
      background: #fff1f2;
      color: #e11d48;
      padding-left: 24px;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 0 24px;
      overflow-x: auto;
    }

    .hot-badge {
      font-weight: 700;
      color: var(--text-primary);
    }

    .nav-links a {
      color: var(--text-secondary);
      font-weight: 500;
      font-size: 14px;
      white-space: nowrap;
    }

    .nav-links a:hover {
      color: var(--primary);
    }

    /* Notification Dropdown Adjustments */
    .notification-dropdown {
      position: absolute;
      top: calc(100% + 15px);
      right: -10px;
      width: 380px;
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(16px);
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
      border: 1px solid rgba(255,255,255,0.4);
      z-index: 1001;
      color: var(--text-primary);
      text-align: left;
    }

    .notification-dropdown::before {
      content: '';
      position: absolute;
      top: -6px;
      right: 28px;
      width: 12px;
      height: 12px;
      background: white;
      transform: rotate(45deg);
      border-left: 1px solid rgba(0,0,0,0.1);
      border-top: 1px solid rgba(0,0,0,0.1);
    }

    .noti-header {
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(0,0,0,0.05);
      background: #f8fafc;
      border-radius: 16px 16px 0 0;
    }

    .noti-header h3 {
      font-size: 16px;
      font-weight: 700;
      margin: 0;
    }

    .mark-all-btn {
      background: none;
      border: none;
      color: var(--primary);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      padding: 4px 8px;
    }

    .noti-list {
      max-height: 400px;
      overflow-y: auto;
    }

    .noti-item {
      display: flex;
      gap: 16px;
      padding: 16px 20px;
      border-bottom: 1px solid rgba(0,0,0,0.03);
      cursor: pointer;
      transition: background 0.2s;
      position: relative;
    }

    .noti-item:hover { background: #f8fafc; }
    .noti-item.unread { background: #fff1f2; }

    .noti-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      flex-shrink: 0;
    }

    .text-primary { color: var(--primary); }
    .text-success { color: var(--success); }
    .text-warning { color: var(--warning); }
    .text-info { color: #0ea5e9; }
    .text-danger { color: var(--danger); }

    .noti-content { flex: 1; }
    .noti-content h4 { font-size: 14px; font-weight: 600; margin: 0 0 4px 0; }
    .noti-content p { font-size: 13px; color: var(--text-secondary); margin: 0 0 6px 0; }
    .noti-time { font-size: 11px; color: #94a3b8; font-weight: 500; }
    .noti-dot {
      width: 8px; height: 8px; border-radius: 50%; background: var(--primary);
      position: absolute; top: 24px; right: 20px;
    }

    .noti-empty { padding: 40px 20px; text-align: center; color: #94a3b8; }
    .noti-empty .material-icons { font-size: 48px; margin-bottom: 12px; opacity: 0.5; }
    .noti-empty p { font-size: 14px; font-weight: 500; margin: 0; }

    @keyframes fade-in-down {
      from { opacity: 0; transform: translateY(-10px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    
    @keyframes ring {
      0% { transform: rotate(0); }
      5% { transform: rotate(15deg); }
      10% { transform: rotate(-15deg); }
      15% { transform: rotate(20deg); }
      20% { transform: rotate(-20deg); }
      25% { transform: rotate(15deg); }
      30% { transform: rotate(-15deg); }
      35% { transform: rotate(0); }
      100% { transform: rotate(0); }
    }
    .bell-ringing { animation: ring 2s ease-in-out infinite; transform-origin: top center; }

    @media (max-width: 768px) {
      .top-bar { display: none; }
      .search-container { display: none; }
      .nav-links { display: none; }
      .category-btn { min-width: auto; padding: 14px; }
      .category-btn span:last-child { display: none; }
      .user-name { display: none; }
    }
  `]
})
/**
 * HEADER COMPONENT - Header chung của ứng dụng
 * Chức năng: Logo, menu điều hướng, giỏ hàng, thông tin user/admin
 */
export class HeaderComponent {
  showNotifications = false;
  showCategories = false;
  searchQuery = '';

  constructor(
    public authService: AuthService,
    public cartService: CartService,
    public notificationService: NotificationService,
    public wishlistService: WishlistService,
    private router: Router,
    private elementRef: ElementRef,
  ) { }

  onSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], { queryParams: { search: this.searchQuery.trim() }, queryParamsHandling: 'merge' });
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    // Đóng dropdown nếu click ra ngoài
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside && this.showNotifications) {
      this.showNotifications = false;
    }
  }

  toggleNotifications(event: Event): void {
    event.stopPropagation();
    this.showNotifications = !this.showNotifications;
  }

  handleNotificationClick(item: any): void {
    if (!item.isRead) {
      this.notificationService.markAsRead(item.id).subscribe();
    }
    
    // Đóng dropdown khi click vào 1 thông báo
    this.showNotifications = false;

    // Parse data if it is a string (due to TypeORM JSON column behavior)
    let notiData = item.data;
    if (typeof notiData === 'string') {
      try {
        notiData = JSON.parse(notiData);
      } catch (e) {}
    }

    // Chuyển hướng dựa trên loại thông báo
    if (item.type === 'order_status_changed' && notiData?.orderId) {
      this.router.navigate(['/account'], { queryParams: { tab: 'orders' } });
    } else {
      this.router.navigate(['/account']);
    }
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe();
  }

  isAdminLoggedIn(): boolean {                // Kiểm tra admin đã login chưa
    return !!localStorage.getItem('adminToken');
  }

  getAdminName(): string {                    // Lấy tên admin hiển thị
    const adminUser = localStorage.getItem('adminUser');
    if (adminUser) {
      try {
        return JSON.parse(adminUser).fullName || 'Admin';
      } catch { return 'Admin'; }
    }
    return 'Admin';
  }

  logoutAdmin(): void {                       // Đăng xuất admin
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    this.router.navigate(['/']);
  }
}
