import { Component, OnInit, signal, DestroyRef, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { Order } from '../../core/models';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <section class="account-page">
      <div class="container">
        <div class="account-layout">
          <!-- Sidebar -->
          <aside class="account-sidebar">
            <div class="user-card">
              <div class="avatar">{{ getInitials() }}</div>
              <div class="user-details">
                <h3>{{ authService.user()?.fullName }}</h3>
                <span>{{ authService.user()?.email }}</span>
                <span class="member-badge badge-{{ authService.user()?.customerType }}">
                  {{ getCustomerTypeLabel() }}
                </span>
              </div>
            </div>

            <div class="loyalty-box">
              <div class="loyalty-item">
                <span class="material-icons">stars</span>
                <div>
                  <strong>{{ authService.user()?.loyaltyPoints || 0 }}</strong>
                  <small>Điểm tích lũy</small>
                </div>
              </div>
              <div class="loyalty-item">
                <span class="material-icons">payments</span>
                <div>
                  <strong>{{ formatCompact(authService.user()?.totalSpent || 0) }}</strong>
                  <small>Tổng chi tiêu</small>
                </div>
              </div>
            </div>

            <nav class="account-nav">
              <button [class.active]="activeTab === 'profile'" (click)="activeTab = 'profile'; editMode = false">
                <span class="material-icons">person</span>
                Thông tin cá nhân
              </button>
              <button [class.active]="activeTab === 'orders'" (click)="activeTab = 'orders'; reloadOrders()">
                <span class="material-icons">shopping_bag</span>
                Đơn hàng của tôi
              </button>
              <button [class.active]="activeTab === 'payments'" (click)="activeTab = 'payments'; loadPayments()">
                <span class="material-icons">receipt_long</span>
                Lịch sử thanh toán
              </button>
              <button [class.active]="activeTab === 'wishlist'" routerLink="/wishlist">
                <span class="material-icons">favorite</span>
                Sản phẩm yêu thích
              </button>
              <button class="logout-btn" (click)="authService.logout()">
                <span class="material-icons">logout</span>
                Đăng xuất
              </button>
            </nav>
          </aside>

          <!-- Content -->
          <div class="account-content">

            <!-- ===== PROFILE TAB ===== -->
            @if (activeTab === 'profile') {
              <div class="content-card">
                <div class="card-header">
                  <h2>Thông tin cá nhân</h2>
                  @if (!editMode) {
                    <button class="btn btn-primary btn-sm" (click)="startEdit()">
                      <span class="material-icons">edit</span>
                      Chỉnh sửa
                    </button>
                  }
                </div>

                @if (!editMode) {
                  <!-- View mode -->
                  <div class="profile-info">
                    <div class="info-row">
                      <span class="label">Họ tên</span>
                      <span class="value">{{ authService.user()?.fullName }}</span>
                    </div>
                    <div class="info-row">
                      <span class="label">Email</span>
                      <span class="value">{{ authService.user()?.email }}</span>
                    </div>
                    <div class="info-row">
                      <span class="label">Số điện thoại</span>
                      <span class="value">{{ authService.user()?.phone || 'Chưa cập nhật' }}</span>
                    </div>
                    <div class="info-row">
                      <span class="label">Địa chỉ</span>
                      <span class="value">{{ authService.user()?.address || 'Chưa cập nhật' }}</span>
                    </div>
                    <div class="info-row">
                      <span class="label">Tỉnh/Thành phố</span>
                      <span class="value">{{ authService.user()?.city || 'Chưa cập nhật' }}</span>
                    </div>
                    <div class="info-row">
                      <span class="label">Cấp độ</span>
                      <span class="value">
                        <span class="member-badge badge-{{ authService.user()?.customerType }}">
                          {{ getCustomerTypeLabel() }}
                        </span>
                      </span>
                    </div>
                    <div class="info-row">
                      <span class="label">Điểm tích lũy</span>
                      <span class="value">{{ authService.user()?.loyaltyPoints }} điểm</span>
                    </div>
                  </div>
                } @else {
                  <!-- Edit mode -->
                  <div class="edit-form">
                    <div class="form-row">
                      <div class="form-group">
                        <label class="form-label">Họ và tên *</label>
                        <input type="text" class="form-control" [(ngModel)]="editData.fullName">
                      </div>
                      <div class="form-group">
                        <label class="form-label">Số điện thoại</label>
                        <input type="tel" class="form-control" [(ngModel)]="editData.phone">
                      </div>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Địa chỉ</label>
                      <textarea class="form-control" [(ngModel)]="editData.address" rows="2"></textarea>
                    </div>
                    <div class="form-row">
                      <div class="form-group">
                        <label class="form-label">Tỉnh/Thành phố</label>
                        <input type="text" class="form-control" [(ngModel)]="editData.city">
                      </div>
                      <div class="form-group">
                        <label class="form-label">Quận/Huyện</label>
                        <input type="text" class="form-control" [(ngModel)]="editData.district">
                      </div>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Phường/Xã</label>
                      <input type="text" class="form-control" [(ngModel)]="editData.ward">
                    </div>

                    <div class="divider"></div>
                    <h3 class="section-label">Đổi mật khẩu <small>(bỏ trống nếu không đổi)</small></h3>
                    <div class="form-row">
                      <div class="form-group">
                        <label class="form-label">Mật khẩu mới</label>
                        <input type="password" class="form-control" [(ngModel)]="editData.newPassword">
                      </div>
                      <div class="form-group">
                        <label class="form-label">Xác nhận mật khẩu</label>
                        <input type="password" class="form-control" [(ngModel)]="editData.confirmPassword">
                      </div>
                    </div>

                    @if (saveError) {
                      <div class="alert-error">{{ saveError }}</div>
                    }
                    @if (saveSuccess) {
                      <div class="alert-success">✓ Cập nhật thông tin thành công!</div>
                    }

                    <div class="edit-actions">
                      <button class="btn btn-secondary" (click)="cancelEdit()">Hủy</button>
                      <button class="btn btn-primary" (click)="saveProfile()" [disabled]="saving">
                        {{ saving ? 'Đang lưu...' : 'Lưu thay đổi' }}
                      </button>
                    </div>
                  </div>
                }
              </div>
            }

            <!-- ===== ORDERS TAB ===== -->
            @if (activeTab === 'orders') {
              <div class="content-card">
                <h2>Đơn hàng của tôi</h2>
                @if (loadingOrders()) {
                  <div class="loading-state">
                    <div class="spinner"></div>
                    <p>Đang tải đơn hàng...</p>
                  </div>
                } @else if (orders().length === 0) {
                  <div class="empty-state">
                    <span class="material-icons">shopping_bag</span>
                    <p>Bạn chưa có đơn hàng nào</p>
                    <a routerLink="/products" class="btn btn-primary">Mua sắm ngay</a>
                  </div>
                } @else {
                  <div class="orders-list">
                    @for (order of orders(); track order.id) {
                      <div class="order-card">
                        <div class="order-header">
                          <div class="order-meta">
                            <span class="order-code">{{ order.orderCode }}</span>
                            <span class="order-date">{{ formatDate(order.createdAt) }}</span>
                          </div>
                          <div class="order-right">
                            <span class="order-status status-{{ order.status }}">{{ getStatusLabel(order.status) }}</span>
                            @if (order.status === 'pending') {
                              <button class="btn-cancel" (click)="cancelOrder(order.id)">Hủy đơn</button>
                            }
                          </div>
                        </div>
                        <div class="order-items">
                          @for (item of order.orderItems; track item.id) {
                            <div class="order-item">
                              @if (item.productImage) {
                                <img [src]="item.productImage" [alt]="item.productName" class="item-img">
                              }
                              <span class="item-name">{{ item.productName }}</span>
                              <span class="item-qty">x{{ item.quantity }}</span>
                              <span class="item-price">{{ formatPrice(item.subtotal) }}</span>
                            </div>
                          }
                        </div>
                        <div class="order-footer">
                          <span class="payment-method">
                            <span class="material-icons">{{ getPaymentIcon(order.paymentMethod) }}</span>
                            {{ getPaymentLabel(order.paymentMethod) }}
                          </span>
                          <span class="order-total">Tổng: <strong>{{ formatPrice(order.totalAmount) }}</strong></span>
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>
            }

            <!-- ===== PAYMENTS TAB ===== -->
            @if (activeTab === 'payments') {
              <div class="content-card">
                <h2>Lịch sử giao dịch thanh toán</h2>
                @if (loadingPayments()) {
                  <div class="loading-state">
                    <div class="spinner"></div>
                    <p>Đang tải...</p>
                  </div>
                } @else if (payments().length === 0) {
                  <div class="empty-state">
                    <span class="material-icons">receipt_long</span>
                    <p>Chưa có giao dịch nào</p>
                  </div>
                } @else {
                  <div class="payments-list">
                    @for (payment of payments(); track payment.id) {
                      <div class="payment-card">
                        <div class="payment-left">
                          <div class="payment-icon" [class]="'provider-' + payment.provider">
                            <span class="material-icons">{{ getProviderIcon(payment.provider) }}</span>
                          </div>
                          <div class="payment-info">
                            <span class="payment-provider">{{ getProviderLabel(payment.provider) }}</span>
                            <span class="payment-order">Đơn hàng: {{ payment.orderCode || '#' + payment.orderId }}</span>
                            @if (payment.transactionId) {
                              <span class="payment-txn">Mã GD: {{ payment.transactionId }}</span>
                            }
                            <span class="payment-date">{{ formatDate(payment.createdAt) }}</span>
                          </div>
                        </div>
                        <div class="payment-right">
                          <span class="payment-amount">{{ formatPrice(payment.amount) }}</span>
                          <span class="payment-status status-{{ payment.status }}">
                            {{ getPaymentStatusLabel(payment.status) }}
                          </span>
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>
            }

          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .account-page { padding: 40px 0 60px; }

    .account-layout {
      display: grid;
      grid-template-columns: 290px 1fr;
      gap: 28px;
    }

    /* Sidebar */
    .account-sidebar {
      height: fit-content;
      position: sticky;
      top: 90px;
    }

    .user-card {
      background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
      color: white;
      border-radius: 16px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 12px;
    }

    .avatar {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: rgba(255,255,255,0.2);
      backdrop-filter: blur(8px);
      border: 2px solid rgba(255,255,255,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .user-details h3 { font-size: 16px; font-weight: 700; margin: 0 0 2px; }
    .user-details span { font-size: 12px; opacity: 0.8; display: block; }

    .member-badge {
      display: inline-block;
      margin-top: 6px;
      padding: 2px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 700;
    }

    .badge-regular { background: rgba(255,255,255,0.2); color: white; }
    .badge-silver { background: #e2e8f0; color: #475569; }
    .badge-gold { background: rgba(245, 158, 11, 0.3); color: #92400e; }
    .badge-platinum { background: rgba(139, 92, 246, 0.3); color: #5b21b6; }

    .loyalty-box {
      background: white;
      border-radius: 12px;
      padding: 16px;
      display: flex;
      gap: 12px;
      margin-bottom: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    }

    .loyalty-item {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .loyalty-item .material-icons { color: var(--primary); font-size: 22px; }
    .loyalty-item strong { display: block; font-size: 16px; font-weight: 700; }
    .loyalty-item small { font-size: 11px; color: var(--text-secondary); }

    .account-nav {
      background: white;
      border-radius: 12px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    }

    .account-nav button {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border: none;
      background: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-secondary);
      cursor: pointer;
      text-align: left;
      width: 100%;
      transition: all 0.2s;
    }

    .account-nav button:hover { background: var(--bg-secondary); color: var(--primary); }
    .account-nav button.active { background: #dbeafe; color: var(--primary); }
    .account-nav button .material-icons { font-size: 20px; }

    .logout-btn { color: var(--danger) !important; }
    .logout-btn:hover { background: #fee2e2 !important; }

    /* Content */
    .content-card {
      background: white;
      border-radius: 16px;
      padding: 28px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .card-header h2 { font-size: 20px; font-weight: 700; margin: 0; }

    .content-card > h2 { font-size: 20px; font-weight: 700; margin-bottom: 24px; }

    /* Profile view */
    .profile-info {}

    .info-row {
      display: flex;
      align-items: center;
      padding: 14px 0;
      border-bottom: 1px solid var(--border-color);
    }

    .info-row .label { width: 160px; color: var(--text-secondary); font-size: 14px; }
    .info-row .value { flex: 1; font-weight: 500; }

    /* Edit form */
    .edit-form {}

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { margin-bottom: 16px; }
    .form-label { display: block; font-size: 13px; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px; }

    .divider { border: none; border-top: 1px solid var(--border-color); margin: 24px 0 16px; }

    .section-label { font-size: 15px; font-weight: 600; margin-bottom: 16px; color: var(--text-primary); }
    .section-label small { font-size: 12px; color: var(--text-secondary); font-weight: 400; }

    .alert-error {
      background: #fee2e2; color: var(--danger);
      padding: 12px 16px; border-radius: 8px; font-size: 14px; margin-bottom: 16px;
    }

    .alert-success {
      background: #dcfce7; color: #16a34a;
      padding: 12px 16px; border-radius: 8px; font-size: 14px; margin-bottom: 16px;
    }

    .edit-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; }

    /* Loading */
    .loading-state { text-align: center; padding: 60px 20px; color: var(--text-secondary); }
    .spinner {
      width: 40px; height: 40px; border: 3px solid var(--border-color);
      border-top-color: var(--primary); border-radius: 50%;
      animation: spin 0.8s linear infinite; margin: 0 auto 16px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* Empty state */
    .empty-state { text-align: center; padding: 60px 20px; }
    .empty-state .material-icons { font-size: 64px; color: var(--text-light); display: block; margin-bottom: 16px; }
    .empty-state p { color: var(--text-secondary); margin-bottom: 20px; }

    /* Orders */
    .orders-list { display: flex; flex-direction: column; gap: 16px; }

    .order-card {
      border: 1px solid var(--border-color);
      border-radius: 12px;
      overflow: hidden;
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 16px;
      background: #f8fafc;
      border-bottom: 1px solid var(--border-color);
    }

    .order-meta { display: flex; align-items: center; gap: 12px; }
    .order-code { font-weight: 700; }
    .order-date { font-size: 13px; color: var(--text-secondary); }

    .order-right { display: flex; align-items: center; gap: 10px; }

    .order-status {
      padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;
    }
    .status-pending { background: rgba(245, 158, 11, 0.12); color: #b45309; }
    .status-confirmed, .status-processing { background: rgba(37, 99, 235, 0.1); color: var(--primary); }
    .status-shipping { background: rgba(99, 102, 241, 0.1); color: #6366f1; }
    .status-delivered { background: rgba(16, 185, 129, 0.1); color: var(--success); }
    .status-cancelled { background: rgba(239, 68, 68, 0.1); color: var(--danger); }

    .btn-cancel {
      font-size: 12px; border: 1px solid var(--danger); color: var(--danger);
      background: none; padding: 4px 10px; border-radius: 6px; cursor: pointer;
      transition: all 0.2s;
    }
    .btn-cancel:hover { background: var(--danger); color: white; }

    .order-items { padding: 12px 16px; display: flex; flex-direction: column; gap: 8px; }

    .order-item {
      display: flex; align-items: center; gap: 10px;
    }

    .item-img {
      width: 40px; height: 40px; border-radius: 6px; object-fit: cover;
      border: 1px solid var(--border-color); flex-shrink: 0;
    }

    .item-name { flex: 1; font-size: 14px; }
    .item-qty { color: var(--text-secondary); font-size: 13px; }
    .item-price { font-weight: 600; font-size: 14px; }

    .order-footer {
      display: flex; justify-content: space-between; align-items: center;
      padding: 12px 16px; border-top: 1px solid var(--border-color);
      background: #fafafa;
    }

    .payment-method {
      display: flex; align-items: center; gap: 6px;
      font-size: 13px; color: var(--text-secondary);
    }

    .payment-method .material-icons { font-size: 16px; }

    .order-total { font-size: 15px; }
    .order-total strong { color: var(--danger); }

    /* Payments */
    .payments-list { display: flex; flex-direction: column; gap: 12px; }

    .payment-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      border: 1px solid var(--border-color);
      border-radius: 12px;
      transition: background 0.2s;
    }

    .payment-card:hover { background: #f8fafc; }

    .payment-left { display: flex; align-items: center; gap: 16px; }

    .payment-icon {
      width: 44px; height: 44px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }

    .provider-vnpay { background: #fff3f3; color: #e11d48; }
    .provider-momo { background: #fdf0ff; color: #a21caf; }
    .provider-bank_transfer { background: #eff6ff; color: var(--primary); }
    .provider-cod { background: #fff7ed; color: #ea580c; }

    .payment-info { display: flex; flex-direction: column; gap: 2px; }
    .payment-provider { font-weight: 600; font-size: 14px; }
    .payment-order { font-size: 13px; color: var(--text-secondary); }
    .payment-txn { font-size: 12px; color: var(--text-light); font-family: monospace; }
    .payment-date { font-size: 12px; color: var(--text-light); }

    .payment-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
    .payment-amount { font-size: 16px; font-weight: 700; color: var(--text-primary); }
    .payment-status {
      padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600;
    }

    .status-success { background: #dcfce7; color: #16a34a; }
    .status-pending { background: #fff7ed; color: #ea580c; }
    .status-failed { background: #fee2e2; color: var(--danger); }
    .status-refunded { background: #f0f9ff; color: var(--primary); }

    @media (max-width: 768px) {
      .account-layout { grid-template-columns: 1fr; }
      .account-sidebar { position: static; }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
/**
 * ACCOUNT COMPONENT - Trang quản lý tài khoản người dùng
 * Chức năng: Xem/chỉnh sửa thông tin cá nhân, lịch sử đơn hàng, lịch sử thanh toán
 */
export class AccountComponent implements OnInit {
  activeTab = 'profile';
  orders = signal<Order[]>([]);
  payments = signal<any[]>([]);
  loadingOrders = signal(false);
  loadingPayments = signal(false);

  // Edit profile
  editMode = false;
  saving = false;
  saveError = '';
  saveSuccess = false;
  editData: any = {};

  destroyRef = inject(DestroyRef);

  constructor(
    public authService: AuthService,
    private orderService: OrderService,
    private http: HttpClient,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.route.queryParams
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        if (params['tab']) {
          this.activeTab = params['tab'];
          if (params['tab'] === 'orders') this.reloadOrders();
          if (params['tab'] === 'payments') this.loadPayments();
        }
      });
  }

  // ===== PROFILE METHODS =====
  startEdit(): void {
    const user = this.authService.user();
    this.editData = {
      fullName: user?.fullName || '',
      phone: user?.phone || '',
      address: user?.address || '',
      city: user?.city || '',
      district: user?.district || '',
      ward: user?.ward || '',
      newPassword: '',
      confirmPassword: '',
    };
    this.editMode = true;
    this.saveError = '';
    this.saveSuccess = false;
  }

  cancelEdit(): void {
    this.editMode = false;
    this.saveError = '';
    this.saveSuccess = false;
  }

  saveProfile(): void {
    if (!this.editData.fullName?.trim()) {
      this.saveError = 'Họ tên không được để trống';
      return;
    }
    if (this.editData.newPassword && this.editData.newPassword !== this.editData.confirmPassword) {
      this.saveError = 'Mật khẩu xác nhận không khớp';
      return;
    }

    this.saving = true;
    this.saveError = '';

    const body: any = {
      fullName: this.editData.fullName,
      phone: this.editData.phone,
      address: this.editData.address,
      city: this.editData.city,
      district: this.editData.district,
      ward: this.editData.ward,
    };
    if (this.editData.newPassword) {
      body.password = this.editData.newPassword;
    }

    this.http.patch(`${environment.apiUrl}/users/profile`, body).subscribe({
      next: (updatedUser: any) => {
        this.saving = false;
        this.saveSuccess = true;
        this.editMode = false;
        // Cập nhật lại localStorage user
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const merged = { ...JSON.parse(storedUser), ...updatedUser };
          localStorage.setItem('user', JSON.stringify(merged));
        }
        setTimeout(() => this.saveSuccess = false, 3000);
      },
      error: (err) => {
        this.saving = false;
        this.saveError = err?.error?.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.';
      }
    });
  }

  // ===== ORDERS METHODS =====
  reloadOrders(): void {
    this.loadingOrders.set(true);
    this.orderService.getMyOrders().subscribe({
      next: (orders) => { this.orders.set(orders); this.loadingOrders.set(false); },
      error: () => this.loadingOrders.set(false),
    });
  }

  cancelOrder(orderId: number): void {
    if (!confirm('Bạn có chắc muốn hủy đơn hàng này?')) return;
    this.orderService.cancelOrder(orderId).subscribe({
      next: () => this.reloadOrders(),
      error: () => alert('Không thể hủy đơn hàng này'),
    });
  }

  // ===== PAYMENTS METHODS =====
  loadPayments(): void {
    if (this.payments().length > 0) return;
    this.loadingPayments.set(true);
    this.http.get<any[]>(`${environment.apiUrl}/payments/my-transactions`).subscribe({
      next: (data) => { this.payments.set(data); this.loadingPayments.set(false); },
      error: () => {
        // Nếu API chưa có, dùng dữ liệu từ orders
        this.loadingPayments.set(false);
        this.buildPaymentsFromOrders();
      },
    });
  }

  /** Tạo lịch sử thanh toán từ đơn hàng nếu API payment chưa sẵn */
  buildPaymentsFromOrders(): void {
    this.orderService.getMyOrders().subscribe({
      next: (orders) => {
        const fakeTxns = orders
          .filter(o => o.paymentStatus !== 'pending' || o.paymentMethod !== 'cod')
          .map(o => ({
            id: o.id,
            orderId: o.id,
            orderCode: o.orderCode,
            provider: o.paymentMethod === 'bank_transfer' ? 'bank_transfer'
              : o.paymentMethod === 'cod' ? 'cod' : 'bank_transfer',
            amount: o.totalAmount,
            status: o.paymentStatus === 'paid' ? 'success'
              : o.paymentStatus === 'refunded' ? 'refunded'
              : o.paymentStatus === 'failed' ? 'failed' : 'pending',
            createdAt: o.createdAt,
          }));
        this.payments.set(fakeTxns);
      },
      error: () => {},
    });
  }

  // ===== HELPERS =====
  getInitials(): string {
    const name = this.authService.user()?.fullName || '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }

  getCustomerTypeLabel(): string {
    const types: Record<string, string> = {
      regular: '🎖️ Thành viên',
      silver: '🥈 Bạc',
      gold: '🥇 Vàng',
      platinum: '💎 Platinum',
    };
    return types[this.authService.user()?.customerType || 'regular'];
  }

  getStatusLabel(status: string): string {
    const s: Record<string, string> = {
      pending: 'Chờ xác nhận', confirmed: 'Đã xác nhận', processing: 'Đang xử lý',
      shipping: 'Đang giao', delivered: 'Đã giao', cancelled: 'Đã hủy', refunded: 'Đã hoàn tiền',
    };
    return s[status] || status;
  }

  getPaymentLabel(method: string): string {
    const m: Record<string, string> = {
      cod: 'Thanh toán khi nhận hàng', bank_transfer: 'Chuyển khoản ngân hàng',
      credit_card: 'Thẻ tín dụng', e_wallet: 'Ví điện tử',
    };
    return m[method] || method;
  }

  getPaymentIcon(method: string): string {
    const m: Record<string, string> = {
      cod: 'local_shipping', bank_transfer: 'account_balance',
      credit_card: 'credit_card', e_wallet: 'account_balance_wallet',
    };
    return m[method] || 'payments';
  }

  getProviderLabel(provider: string): string {
    const p: Record<string, string> = {
      vnpay: 'VNPay', momo: 'MoMo', bank_transfer: 'Chuyển khoản', cod: 'Tiền mặt',
    };
    return p[provider] || provider;
  }

  getProviderIcon(provider: string): string {
    const p: Record<string, string> = {
      vnpay: 'credit_card', momo: 'account_balance_wallet',
      bank_transfer: 'account_balance', cod: 'local_shipping',
    };
    return p[provider] || 'payments';
  }

  getPaymentStatusLabel(status: string): string {
    const s: Record<string, string> = {
      success: 'Thành công', pending: 'Đang chờ', failed: 'Thất bại', refunded: 'Hoàn tiền',
    };
    return s[status] || status;
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }

  formatCompact(amount: number): string {
    if (amount >= 1000000) return (amount / 1000000).toFixed(1) + 'tr';
    if (amount >= 1000) return (amount / 1000).toFixed(0) + 'k';
    return amount.toLocaleString('vi-VN') + 'đ';
  }

  formatDate(date: any): string {
    return new Date(date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
}
