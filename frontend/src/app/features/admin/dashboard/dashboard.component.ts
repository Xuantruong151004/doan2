import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { environment } from '@environments/environment';

interface DashboardStats {
  stats: {
    totalProducts: number;
    totalCustomers: number;
    pendingOrders: number;
    totalOrders: number;
    monthlyRevenue: number;
  };
  recentOrders: {
    id: number;
    orderCode: string;
    customerName: string;
    totalAmount: number;
    status: string;
    createdAt: Date;
  }[];
  topProducts: {
    id: number;
    name: string;
    imageUrl: string;
    price: number;
  }[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="dashboard">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon products">
            <span class="material-icons">inventory_2</span>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ data()?.stats?.totalProducts || 0 }}</span>
            <span class="stat-label">Sản phẩm</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon orders">
            <span class="material-icons">shopping_cart</span>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ data()?.stats?.pendingOrders || 0 }}</span>
            <span class="stat-label">Đơn chờ xác nhận</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon customers">
            <span class="material-icons">people</span>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ data()?.stats?.totalCustomers || 0 }}</span>
            <span class="stat-label">Khách hàng</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon revenue">
            <span class="material-icons">payments</span>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ formatRevenue(data()?.stats?.monthlyRevenue || 0) }}</span>
            <span class="stat-label">Doanh thu tháng</span>
          </div>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="card">
          <div class="card-header">
            <h3>Đơn hàng gần đây</h3>
            <a routerLink="/admin/orders" class="view-all">Xem tất cả</a>
          </div>
          @if (loading()) {
            <p class="loading">Đang tải...</p>
          } @else if (data()?.recentOrders?.length === 0) {
            <p class="placeholder">Chưa có đơn hàng nào</p>
          } @else {
            <table class="mini-table">
              <thead>
                <tr>
                  <th>Mã đơn</th>
                  <th>Khách hàng</th>
                  <th>Tổng tiền</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                @for (order of data()?.recentOrders; track order.id) {
                  <tr>
                    <td><span class="order-code">{{ order.orderCode }}</span></td>
                    <td>{{ order.customerName }}</td>
                    <td class="amount">{{ formatPrice(order.totalAmount) }}</td>
                    <td><span class="status status-{{ order.status }}">{{ getStatusLabel(order.status) }}</span></td>
                  </tr>
                }
              </tbody>
            </table>
          }
        </div>
        <div class="card">
          <div class="card-header">
            <h3>Sản phẩm nổi bật</h3>
            <a routerLink="/admin/products" class="view-all">Xem tất cả</a>
          </div>
          @if (loading()) {
            <p class="loading">Đang tải...</p>
          } @else if (data()?.topProducts?.length === 0) {
            <p class="placeholder">Chưa có sản phẩm</p>
          } @else {
            <div class="product-list">
              @for (product of data()?.topProducts; track product.id) {
                <div class="product-item">
                  <img [src]="product.imageUrl || 'https://via.placeholder.com/50x50'" [alt]="product.name">
                  <div class="product-info">
                    <span class="product-name">{{ product.name }}</span>
                    <span class="product-price">{{ formatPrice(product.price) }}</span>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .stat-icon {
      width: 56px;
      height: 56px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-icon .material-icons {
      font-size: 28px;
      color: white;
    }

    .stat-icon.products { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
    .stat-icon.orders { background: linear-gradient(135deg, #10b981, #059669); }
    .stat-icon.customers { background: linear-gradient(135deg, #f59e0b, #d97706); }
    .stat-icon.revenue { background: linear-gradient(135deg, #8b5cf6, #7c3aed); }

    .stat-value {
      display: block;
      font-size: 28px;
      font-weight: 700;
    }

    .stat-label {
      color: var(--text-secondary);
      font-size: 14px;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }

    .card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .card h3 {
      font-size: 18px;
      margin: 0;
    }

    .view-all {
      color: var(--primary);
      font-size: 14px;
      font-weight: 500;
    }

    .placeholder, .loading {
      color: var(--text-secondary);
      text-align: center;
      padding: 40px;
    }

    .mini-table {
      width: 100%;
      border-collapse: collapse;
    }

    .mini-table th, .mini-table td {
      padding: 12px 8px;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
    }

    .mini-table th {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      text-transform: uppercase;
    }

    .order-code {
      color: var(--primary);
      font-weight: 500;
    }

    .amount {
      font-weight: 600;
      color: var(--danger);
    }

    .status {
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 500;
    }

    .status-pending { background: rgba(245, 158, 11, 0.1); color: #d97706; }
    .status-confirmed { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
    .status-processing { background: rgba(139, 92, 246, 0.1); color: #8b5cf6; }
    .status-shipping { background: rgba(6, 182, 212, 0.1); color: #0891b2; }
    .status-delivered { background: rgba(16, 185, 129, 0.1); color: #059669; }
    .status-cancelled { background: rgba(239, 68, 68, 0.1); color: #dc2626; }

    .product-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .product-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 0;
      border-bottom: 1px solid var(--border-color);
    }

    .product-item:last-child {
      border-bottom: none;
    }

    .product-item img {
      width: 48px;
      height: 48px;
      border-radius: 8px;
      object-fit: cover;
    }

    .product-info {
      display: flex;
      flex-direction: column;
    }

    .product-name {
      font-weight: 500;
      font-size: 14px;
    }

    .product-price {
      color: var(--danger);
      font-weight: 600;
      font-size: 13px;
    }

    @media (max-width: 1200px) {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .stats-grid {
        grid-template-columns: 1fr;
      }
      .dashboard-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
/**
 * DASHBOARD COMPONENT - Trang tổng quan quản trị
 * Chức năng: Hiển thị thống kê tổng quan (doanh thu, đơn hàng...), biểu đồ và danh sách mới nhất
 */
export class DashboardComponent implements OnInit {
  data = signal<DashboardStats | null>(null);  // Dữ liệu thống kê
  loading = signal(true);

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {                  // Gọi API lấy số liệu thống kê
    this.http.get<DashboardStats>(`${environment.apiUrl}/admin/dashboard/stats`)
      .subscribe({
        next: (response) => {
          this.data.set(response);
          this.loading.set(false);
        },
        error: () => { this.loading.set(false); },
      });
  }

  formatPrice(price: number): string {         // Format tiền VND
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }

  formatRevenue(revenue: number): string {     // Format doanh thu dạng rút gọn (1B, 1M)
    if (revenue >= 1000000000) return `${(revenue / 1000000000).toFixed(1)}B đ`;
    if (revenue >= 1000000) return `${(revenue / 1000000).toFixed(1)}M đ`;
    return this.formatPrice(revenue);
  }

  getStatusLabel(status: string): string {     // Display text cho trạng thái đơn hàng
    const labels: Record<string, string> = {
      pending: 'Chờ xác nhận',
      confirmed: 'Đã xác nhận',
      processing: 'Đang xử lý',
      shipping: 'Đang giao',
      delivered: 'Đã giao',
      cancelled: 'Đã hủy',
    };
    return labels[status] || status;
  }
}
