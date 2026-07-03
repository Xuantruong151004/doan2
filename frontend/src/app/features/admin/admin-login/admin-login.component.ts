import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { environment } from '@environments/environment';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="admin-login-page">
      <div class="login-card">
        <div class="login-header">
          <span class="logo">📱</span>
          <h1>Admin Portal</h1>
          <p>Đăng nhập để quản lý hệ thống</p>
        </div>

        <form (ngSubmit)="login()">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" [(ngModel)]="email" name="email" required placeholder="admin&#64;phoneshop.com">
          </div>
          <div class="form-group">
            <label class="form-label">Mật khẩu</label>
            <input type="password" class="form-control" [(ngModel)]="password" name="password" required placeholder="••••••••">
          </div>

          @if (error) {
            <div class="error-message">{{ error }}</div>
          }

          <button type="submit" class="btn btn-primary btn-lg" [disabled]="loading">
            {{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .admin-login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
      padding: 20px;
    }

    .login-card {
      background: white;
      border-radius: 16px;
      padding: 48px;
      width: 100%;
      max-width: 420px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    }

    .login-header {
      text-align: center;
      margin-bottom: 32px;
    }

    .logo {
      font-size: 48px;
      display: block;
      margin-bottom: 16px;
    }

    .login-header h1 {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 8px;
    }

    .login-header p {
      color: var(--text-secondary);
    }

    .form-group {
      margin-bottom: 20px;
    }

    .btn {
      width: 100%;
    }

    .error-message {
      background: rgba(239, 68, 68, 0.1);
      color: var(--danger);
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 16px;
      text-align: center;
    }
  `]
})
/**
 * ADMIN LOGIN COMPONENT - Đăng nhập quản trị
 * Chức năng: Form đăng nhập dành riêng cho admin, lưu adminToken
 */
export class AdminLoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private http: HttpClient,
    private router: Router,
  ) { }

  login(): void {                       // Xử lý đăng nhập admin
    if (!this.email || !this.password) {
      this.error = 'Vui lòng nhập email và mật khẩu';
      return;
    }

    this.loading = true;
    this.error = '';

    // Gọi API login admin (endpoint riêng)
    this.http.post<any>(`${environment.apiUrl}/auth/admin/login`, {
      email: this.email,
      password: this.password,
    }).subscribe({
      next: (response) => {
        // Lưu token và thông tin admin vào localStorage riêng
        localStorage.setItem('adminToken', response.accessToken);
        localStorage.setItem('adminUser', JSON.stringify(response.admin));
        this.router.navigate(['/admin/dashboard']);  // Chuyển hướng vào dashboard
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Đăng nhập thất bại';
      },
    });
  }
}
