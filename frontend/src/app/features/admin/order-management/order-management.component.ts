import { Component, OnInit, signal } from '@angular/core';

import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models';

@Component({
  selector: 'app-order-management',
  standalone: true,
  template: `
    <div class="order-management">
      <!-- Filters -->
      <div class="toolbar">
        <div class="filter-group">
          <select (change)="filterByStatus($event)">
            <option value="">Tất cả trạng thái</option>
            <option value="pending">Chờ xác nhận</option>
            <option value="confirmed">Đã xác nhận</option>
            <option value="processing">Đang xử lý</option>
            <option value="shipping">Đang giao</option>
            <option value="delivered">Đã giao</option>
            <option value="cancelled">Đã hủy</option>
          </select>
        </div>
        <div class="action-group">
          <button class="btn-progress" (click)="progressAllOrders()" [disabled]="progressing()">
            <span class="material-icons">fast_forward</span>
            {{ progressing() ? 'Đang xử lý...' : 'Tiến hành tất cả' }}
          </button>
        </div>
      </div>

      <!-- Orders Table -->
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Tổng tiền</th>
              <th>Thanh toán</th>
              <th>Trạng thái</th>
              <th>Ngày đặt</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            @if (loading()) {
              <tr>
                <td colspan="7" class="loading-cell">Đang tải...</td>
              </tr>
            } @else if (orders().length === 0) {
              <tr>
                <td colspan="7" class="empty-cell">Không có đơn hàng nào</td>
              </tr>
            } @else {
              @for (order of orders(); track order.id) {
                <tr>
                  <td>
                    <span class="order-code">{{ order.orderCode }}</span>
                  </td>
                  <td>
                    <div class="customer-info">
                      <span class="name">{{ order.shippingName }}</span>
                      <span class="phone">{{ order.shippingPhone }}</span>
                    </div>
                  </td>
                  <td>
                    <span class="total">{{ formatPrice(order.totalAmount) }}</span>
                  </td>
                  <td>
                    <span class="payment-status status-{{ order.paymentStatus }}">
                      {{ getPaymentLabel(order.paymentStatus) }}
                    </span>
                  </td>
                  <td>
                    <select class="status-select" [value]="order.status" (change)="updateStatus(order.id, $event)">
                      <option value="pending">Chờ xác nhận</option>
                      <option value="confirmed">Đã xác nhận</option>
                      <option value="processing">Đang xử lý</option>
                      <option value="shipping">Đang giao</option>
                      <option value="delivered">Đã giao</option>
                      <option value="cancelled">Đã hủy</option>
                    </select>
                  </td>
                  <td>{{ formatDate(order.createdAt) }}</td>
                  <td>
                    <div class="action-buttons">
                      @if (order.status === 'pending') {
                        <button class="action-btn confirm" title="Xác nhận nhanh" (click)="confirmOrder(order.id)">
                          <span class="material-icons">check_circle</span>
                        </button>
                      }
                      <button class="action-btn view" title="Xem chi tiết">
                        <span class="material-icons">visibility</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .toolbar {
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .action-group {
      display: flex;
      gap: 12px;
    }

    .btn-progress {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-progress:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .btn-progress:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-progress .material-icons {
      font-size: 20px;
    }

    .filter-group select {
      padding: 10px 16px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      background: white;
      min-width: 200px;
    }

    .table-container {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
    }

    .data-table th,
    .data-table td {
      padding: 16px;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
    }

    .data-table th {
      background: #f8fafc;
      font-weight: 600;
      font-size: 13px;
      color: var(--text-secondary);
      text-transform: uppercase;
    }

    .order-code {
      font-weight: 600;
      color: var(--primary);
    }

    .customer-info .name {
      display: block;
      font-weight: 500;
    }

    .customer-info .phone {
      font-size: 12px;
      color: var(--text-secondary);
    }

    .total {
      font-weight: 600;
      color: var(--danger);
    }

    .payment-status {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .status-pending { background: rgba(245, 158, 11, 0.1); color: var(--warning); }
    .status-paid { background: rgba(16, 185, 129, 0.1); color: var(--success); }
    .status-failed { background: rgba(239, 68, 68, 0.1); color: var(--danger); }

    .status-select {
      padding: 6px 12px;
      border: 1px solid var(--border-color);
      border-radius: 6px;
      background: white;
      font-size: 13px;
    }

    .action-buttons {
      display: flex;
      gap: 8px;
    }

    .action-btn {
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }

    .action-btn.view {
      background: rgba(37, 99, 235, 0.1);
      color: var(--primary);
    }

    .action-btn.view:hover {
      background: rgba(37, 99, 235, 0.2);
    }

    .action-btn.confirm {
      background: rgba(16, 185, 129, 0.15);
      color: #059669;
    }

    .action-btn.confirm:hover {
      background: rgba(16, 185, 129, 0.3);
      transform: scale(1.05);
    }

    .action-btn .material-icons {
      font-size: 18px;
    }

    .loading-cell, .empty-cell {
      text-align: center;
      padding: 40px !important;
      color: var(--text-secondary);
    }
  `]
})
/**
 * ORDER MANAGEMENT COMPONENT - Quản lý đơn hàng
 * Chức năng: Hiển thị danh sách đơn hàng, lọc theo trạng thái, cập nhật trạng thái đơn (admin)
 */
export class OrderManagementComponent implements OnInit {
  orders = signal<Order[]>([]);       // Danh sách đơn hàng
  loading = signal(true);
  progressing = signal(false);
  statusFilter = '';                  // Bộ lọc trạng thái

  constructor(private orderService: OrderService) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {                // Load đơn hàng với filter hiện tại
    this.loading.set(true);
    this.orderService.getAllOrders({ status: this.statusFilter || undefined }).subscribe({
      next: (response) => {
        this.orders.set(response.data);
        this.loading.set(false);
      },
      error: () => { this.loading.set(false); },
    });
  }

  filterByStatus(event: Event): void { // Thay đổi filter
    this.statusFilter = (event.target as HTMLSelectElement).value;
    this.loadOrders();
  }

  updateStatus(orderId: number, event: Event): void { // Cập nhật trạng thái
    const status = (event.target as HTMLSelectElement).value;
    this.orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => this.loadOrders(),
      error: () => alert('Không thể cập nhật trạng thái'),
    });
  }

  confirmOrder(orderId: number): void { // Xác nhận nhanh đơn hàng
    this.orderService.updateOrderStatus(orderId, 'confirmed').subscribe({
      next: () => { this.loadOrders(); },
      error: () => alert('Không thể xác nhận đơn hàng'),
    });
  }

  getPaymentLabel(status: string): string { // Display text cho trạng thái thanh toán
    const labels: Record<string, string> = {
      pending: 'Chưa thanh toán',
      paid: 'Đã thanh toán',
      failed: 'Thất bại',
      refunded: 'Đã hoàn tiền',
    };
    return labels[status] || status;
  }

  formatPrice(price: number): string { // Format tiền VND
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }

  formatDate(date: Date): string {     // Format ngày
    return new Date(date).toLocaleDateString('vi-VN');
  }

  progressAllOrders(): void {          // (Test function) Tiến hành tất cả đơn hàng
    this.progressing.set(true);
    this.orderService.progressAllNow().subscribe({
      next: () => {
        this.loadOrders();
        this.progressing.set(false);
        alert('Đã tiến hành tất cả đơn hàng thành công!');
      },
      error: () => {
        this.progressing.set(false);
        alert('Không thể tiến hành đơn hàng');
      },
    });
  }
}

