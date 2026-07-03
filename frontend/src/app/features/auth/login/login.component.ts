import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <section class="auth-page">
      <div class="auth-card">
        <h1>Đăng nhập</h1>
        <p class="subtitle">Chào mừng bạn quay trở lại!</p>

        <form (ngSubmit)="login()">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" [(ngModel)]="email" name="email" required placeholder="your&#64;email.com">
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

        <p class="auth-link">
          Chưa có tài khoản? <a routerLink="/register">Đăng ký ngay</a>
        </p>
      </div>
    </section>
  `,
  styles: [`
    .auth-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 200px);
      padding: 40px 20px;
    }

    .auth-card {
      background: white;
      padding: 40px;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-lg);
      width: 100%;
      max-width: 420px;
    }

    .auth-card h1 {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 8px;
    }

    .subtitle {
      color: var(--text-secondary);
      margin-bottom: 30px;
    }

    .auth-card .btn {
      width: 100%;
      margin-top: 10px;
    }

    .error-message {
      background: rgba(239, 68, 68, 0.1);
      color: var(--danger);
      padding: 12px;
      border-radius: var(--border-radius-sm);
      margin-bottom: 16px;
    }

    .auth-link {
      text-align: center;
      margin-top: 24px;
      color: var(--text-secondary);
    }
  `]
})
/**
 * LOGIN COMPONENT - Trang đăng nhập
 * Chức năng: Form đăng nhập, validate input, gọi API login
 */
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) { }

  login(): void {                             // Xử lý đăng nhập
    if (!this.email || !this.password) {
      this.error = 'Vui lòng nhập email và mật khẩu';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/']);    // Thành công -> về trang chủ
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Đăng nhập thất bại';
      },
    });
  }
}
