import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <section class="auth-page">
      <div class="auth-card">
        <h1>Đăng ký</h1>
        <p class="subtitle">Tạo tài khoản để mua sắm</p>

        <form (ngSubmit)="register()">
          <div class="form-group">
            <label class="form-label">Họ tên</label>
            <input type="text" class="form-control" [(ngModel)]="fullName" name="fullName" required placeholder="Nguyễn Văn A">
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" [(ngModel)]="email" name="email" required placeholder="your&#64;email.com">
          </div>
          <div class="form-group">
            <label class="form-label">Số điện thoại</label>
            <input type="tel" class="form-control" [(ngModel)]="phone" name="phone" placeholder="0901234567">
          </div>
          <div class="form-group">
            <label class="form-label">Mật khẩu</label>
            <input type="password" class="form-control" [(ngModel)]="password" name="password" required placeholder="Tối thiểu 6 ký tự">
          </div>

          @if (error) {
            <div class="error-message">{{ error }}</div>
          }

          <button type="submit" class="btn btn-primary btn-lg" [disabled]="loading">
            {{ loading ? 'Đang xử lý...' : 'Đăng ký' }}
          </button>
        </form>

        <p class="auth-link">
          Đã có tài khoản? <a routerLink="/login">Đăng nhập</a>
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
export class RegisterComponent {
  fullName = '';
  email = '';
  phone = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) { }

  register(): void {
    // Trim whitespace
    this.fullName = this.fullName?.trim() || '';
    this.email = this.email?.trim() || '';
    this.password = this.password?.trim() || '';

    console.log('Register called with:', { fullName: this.fullName, email: this.email, password: this.password ? '***' : '' });

    if (!this.fullName || !this.email || !this.password) {
      console.log('Validation failed:', { fullName: !!this.fullName, email: !!this.email, password: !!this.password });
      this.error = 'Vui lòng điền đầy đủ thông tin';
      return;
    }

    if (this.password.length < 6) {
      this.error = 'Mật khẩu phải có ít nhất 6 ký tự';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.register({
      email: this.email,
      password: this.password,
      fullName: this.fullName,
      phone: this.phone,
    }).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Đăng ký thất bại';
      },
    });
  }
}
