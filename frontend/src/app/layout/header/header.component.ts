import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <!-- Logo -->
          <a routerLink="/" class="logo">
            <span class="logo-icon">📱</span>
            <span class="logo-text">PhoneShop</span>
          </a>

          <!-- Navigation -->
          <nav class="nav">
            <a routerLink="/" class="nav-link">Trang chủ</a>
            <a routerLink="/products" class="nav-link">Sản phẩm</a>
          </nav>

          <!-- Actions -->
          <div class="header-actions">
            <!-- Cart -->
            <a routerLink="/cart" class="cart-btn">
              <span class="material-icons">shopping_cart</span>
              @if (authService.isLoggedIn() && cartService.itemCount() > 0) {
                <span class="cart-badge">{{ cartService.itemCount() }}</span>
              }
            </a>

            <!-- Auth - Check both customer and admin -->
            @if (isAdminLoggedIn()) {
              <div class="user-menu">
                <a routerLink="/admin/dashboard" class="user-btn admin-user">
                  <span class="material-icons">admin_panel_settings</span>
                  <span class="user-name">{{ getAdminName() }}</span>
                </a>
                <button class="btn btn-sm btn-secondary" (click)="logoutAdmin()">
                  Đăng xuất
                </button>
              </div>
            } @else if (authService.isLoggedIn()) {
              <div class="user-menu">
                <a routerLink="/account" class="user-btn">
                  <span class="material-icons">person</span>
                  <span class="user-name">{{ authService.user()?.fullName }}</span>
                </a>
                <button class="btn btn-sm btn-secondary" (click)="authService.logout()">
                  Đăng xuất
                </button>
              </div>
            } @else {
              <div class="auth-btns">
                <a routerLink="/login" class="btn btn-sm btn-secondary">Đăng nhập</a>
                <a routerLink="/register" class="btn btn-sm btn-primary">Đăng ký</a>
              </div>
            }
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 24px;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
    }

    .logo-icon {
      font-size: 28px;
    }

    .logo-text {
      font-size: 24px;
      font-weight: 700;
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .nav {
      display: flex;
      gap: 24px;
    }

    .nav-link {
      color: var(--text-secondary);
      font-weight: 500;
      padding: 8px 0;
      position: relative;
    }

    .nav-link:hover {
      color: var(--primary);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .cart-btn {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--bg-secondary);
      color: var(--text-primary);
      transition: var(--transition);
    }

    .cart-btn:hover {
      background: var(--primary);
      color: white;
    }

    .cart-badge {
      position: absolute;
      top: -4px;
      right: -4px;
      min-width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 600;
      color: white;
      background: var(--danger);
      border-radius: 10px;
      padding: 0 6px;
    }

    .user-menu {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .user-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-primary);
    }

    .admin-user {
      color: var(--primary);
    }

    .user-name {
      font-weight: 500;
    }

    .auth-btns {
      display: flex;
      gap: 8px;
    }

    @media (max-width: 768px) {
      .nav {
        display: none;
      }

      .user-name {
        display: none;
      }
    }
  `]
})
export class HeaderComponent {
  constructor(
    public authService: AuthService,
    public cartService: CartService,
    private router: Router,
  ) { }

  isAdminLoggedIn(): boolean {
    return !!localStorage.getItem('adminToken');
  }

  getAdminName(): string {
    const adminUser = localStorage.getItem('adminUser');
    if (adminUser) {
      try {
        return JSON.parse(adminUser).fullName || 'Admin';
      } catch {
        return 'Admin';
      }
    }
    return 'Admin';
  }

  logoutAdmin(): void {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    this.router.navigate(['/']);
  }
}
