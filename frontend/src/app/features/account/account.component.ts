import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { Order } from '../../core/models';

@Component({
    selector: 'app-account',
    standalone: true,
    imports: [RouterLink],
    template: `
    <section class="account-page">
      <div class="container">
        <div class="account-layout">
          <!-- Sidebar -->
          <aside class="account-sidebar">
            <div class="user-info">
              <div class="avatar">{{ getInitials() }}</div>
              <div class="user-details">
                <h3>{{ authService.user()?.fullName }}</h3>
                <span>{{ authService.user()?.email }}</span>
              </div>
            </div>
            <nav class="account-nav">
              <button [class.active]="activeTab === 'profile'" (click)="activeTab = 'profile'">
                <span class="material-icons">person</span>
                Thông tin cá nhân
              </button>
              <button [class.active]="activeTab === 'orders'" (click)="activeTab = 'orders'; loadOrders()">
                <span class="material-icons">shopping_bag</span>
                Đơn hàng của tôi
              </button>
              <button (click)="authService.logout()">
                <span class="material-icons">logout</span>
                Đăng xuất
              </button>
            </nav>
          </aside>

          <!-- Content -->
          <div class="account-content">
            @if (activeTab === 'profile') {
              <div class="content-card">
                <h2>Thông tin cá nhân</h2>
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
                    <span class="label">Cấp độ khách hàng</span>
                    <span class="value badge-{{ authService.user()?.customerType }}">
                      {{ getCustomerTypeLabel() }}
                    </span>
                  </div>
                  <div class="info-row">
                    <span class="label">Điểm tích lũy</span>
                    <span class="value">{{ authService.user()?.loyaltyPoints }} điểm</span>
                  </div>
                </div>
              </div>
            }

            @if (activeTab === 'orders') {
              <div class="content-card">
                <h2>Đơn hàng của tôi</h2>
                @if (loadingOrders()) {
                  <p>Đang tải...</p>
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
                          <div class="order-info">
                            <span class="order-code">{{ order.orderCode }}</span>
                            <span class="order-date">{{ formatDate(order.createdAt) }}</span>
                          </div>
                          <span class="order-status status-{{ order.status }}">{{ getStatusLabel(order.status) }}</span>
                        </div>
                        <div class="order-items">
                          @for (item of order.orderItems; track item.id) {
                            <div class="order-item">
                              <span class="item-name">{{ item.productName }}</span>
                              <span class="item-qty">x{{ item.quantity }}</span>
                              <span class="item-price">{{ formatPrice(item.subtotal) }}</span>
                            </div>
                          }
                        </div>
                        <div class="order-footer">
                          <span class="total">Tổng: {{ formatPrice(order.totalAmount) }}</span>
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
    .account-page {
      padding: 40px 0;
    }

    .account-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 30px;
    }

    .account-sidebar {
      background: white;
      border-radius: var(--border-radius);
      padding: 24px;
      height: fit-content;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 16px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border-color);
      margin-bottom: 20px;
    }

    .avatar {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 600;
    }

    .user-details h3 {
      font-size: 16px;
      font-weight: 600;
    }

    .user-details span {
      font-size: 13px;
      color: var(--text-secondary);
    }

    .account-nav {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .account-nav button {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border: none;
      background: none;
      border-radius: var(--border-radius-sm);
      font-size: 14px;
      color: var(--text-secondary);
      cursor: pointer;
      text-align: left;
      width: 100%;
    }

    .account-nav button:hover,
    .account-nav button.active {
      background: var(--bg-secondary);
      color: var(--primary);
    }

    .content-card {
      background: white;
      border-radius: var(--border-radius);
      padding: 30px;
    }

    .content-card h2 {
      font-size: 20px;
      margin-bottom: 24px;
    }

    .info-row {
      display: flex;
      padding: 16px 0;
      border-bottom: 1px solid var(--border-color);
    }

    .info-row .label {
      width: 150px;
      color: var(--text-secondary);
    }

    .info-row .value {
      flex: 1;
      font-weight: 500;
    }

    .empty-state {
      text-align: center;
      padding: 40px;
    }

    .empty-state .material-icons {
      font-size: 64px;
      color: var(--text-light);
    }

    .order-card {
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
      margin-bottom: 16px;
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      background: var(--bg-secondary);
    }

    .order-code {
      font-weight: 600;
    }

    .order-date {
      font-size: 13px;
      color: var(--text-secondary);
      margin-left: 12px;
    }

    .order-status {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 500;
    }

    .status-pending { background: rgba(245, 158, 11, 0.1); color: var(--warning); }
    .status-confirmed, .status-processing { background: rgba(37, 99, 235, 0.1); color: var(--primary); }
    .status-shipping { background: rgba(99, 102, 241, 0.1); color: #6366f1; }
    .status-delivered { background: rgba(16, 185, 129, 0.1); color: var(--success); }
    .status-cancelled { background: rgba(239, 68, 68, 0.1); color: var(--danger); }

    .order-items {
      padding: 16px;
    }

    .order-item {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
    }

    .item-name {
      flex: 1;
    }

    .item-qty {
      color: var(--text-secondary);
      margin: 0 16px;
    }

    .order-footer {
      padding: 16px;
      border-top: 1px solid var(--border-color);
      text-align: right;
    }

    .total {
      font-weight: 600;
      font-size: 16px;
    }

    @media (max-width: 768px) {
      .account-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AccountComponent implements OnInit {
    activeTab = 'profile';
    orders = signal<Order[]>([]);
    loadingOrders = signal(false);

    constructor(
        public authService: AuthService,
        private orderService: OrderService,
    ) { }

    ngOnInit(): void { }

    loadOrders(): void {
        if (this.orders().length > 0) return;

        this.loadingOrders.set(true);
        this.orderService.getMyOrders().subscribe({
            next: (orders) => {
                this.orders.set(orders);
                this.loadingOrders.set(false);
            },
            error: () => {
                this.loadingOrders.set(false);
            },
        });
    }

    getInitials(): string {
        const name = this.authService.user()?.fullName || '';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    }

    getCustomerTypeLabel(): string {
        const types: Record<string, string> = {
            regular: 'Thường',
            silver: 'Bạc',
            gold: 'Vàng',
            platinum: 'Platinum',
        };
        return types[this.authService.user()?.customerType || 'regular'];
    }

    getStatusLabel(status: string): string {
        const statuses: Record<string, string> = {
            pending: 'Chờ xác nhận',
            confirmed: 'Đã xác nhận',
            processing: 'Đang xử lý',
            shipping: 'Đang giao',
            delivered: 'Đã giao',
            cancelled: 'Đã hủy',
            refunded: 'Đã hoàn tiền',
        };
        return statuses[status] || status;
    }

    formatPrice(price: number): string {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(price);
    }

    formatDate(date: Date): string {
        return new Date(date).toLocaleDateString('vi-VN');
    }
}
