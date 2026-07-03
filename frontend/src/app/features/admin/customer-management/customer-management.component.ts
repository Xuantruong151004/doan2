import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { environment } from '@environments/environment';
import { User } from '../../../core/models';

@Component({
  selector: 'app-customer-management',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="customer-management">
      <!-- Toolbar -->
      <div class="toolbar">
        <div class="search-box-wrap">
          <span class="material-icons">search</span>
          <input type="text" [(ngModel)]="searchTerm" placeholder="Tìm khách hàng..." (input)="filterCustomers()">
        </div>
        <div class="filter-wrap">
          <select [(ngModel)]="filterType" (change)="filterCustomers()">
            <option value="">Tất cả loại KH</option>
            <option value="regular">Thường</option>
            <option value="silver">Bạc</option>
            <option value="gold">Vàng</option>
            <option value="platinum">Platinum</option>
          </select>
          <select [(ngModel)]="filterStatus" (change)="filterCustomers()">
            <option value="">Tất cả trạng thái</option>
            <option value="active">Hoạt động</option>
            <option value="inactive">Bị khóa</option>
          </select>
        </div>
        <span class="count-info">{{ filteredCustomers().length }} khách hàng</span>
      </div>

      <!-- Table -->
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Khách hàng</th>
              <th>Email</th>
              <th>Điện thoại</th>
              <th>Loại KH</th>
              <th>Tổng chi tiêu</th>
              <th>Điểm tích lũy</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            @if (loading()) {
              <tr>
                <td colspan="9" class="loading-cell">
                  <div class="loading-inner">
                    <div class="spinner"></div>
                    Đang tải...
                  </div>
                </td>
              </tr>
            } @else if (filteredCustomers().length === 0) {
              <tr>
                <td colspan="9" class="empty-cell">Không có khách hàng nào</td>
              </tr>
            } @else {
              @for (customer of filteredCustomers(); track customer.id) {
                <tr>
                  <td class="id-cell">#{{ customer.id }}</td>
                  <td>
                    <div class="customer-name-cell">
                      <div class="avatar-sm">{{ getInitials(customer.fullName) }}</div>
                      <span class="customer-name">{{ customer.fullName }}</span>
                    </div>
                  </td>
                  <td>{{ customer.email }}</td>
                  <td>{{ customer.phone || '—' }}</td>
                  <td>
                    <span class="customer-type type-{{ customer.customerType }}">
                      {{ getCustomerTypeLabel(customer.customerType) }}
                    </span>
                  </td>
                  <td class="spent-cell">{{ formatPrice(customer.totalSpent) }}</td>
                  <td>
                    <span class="points-badge">
                      <span class="material-icons">stars</span>
                      {{ customer.loyaltyPoints }}
                    </span>
                  </td>
                  <td>
                    <span class="status" [class.active]="customer.isActive" [class.inactive]="!customer.isActive">
                      {{ customer.isActive ? '✓ Hoạt động' : '✗ Bị khóa' }}
                    </span>
                  </td>
                  <td>
                    <div class="actions">
                      <button
                        class="toggle-btn"
                        [class.lock-btn]="customer.isActive"
                        [class.unlock-btn]="!customer.isActive"
                        [disabled]="togglingId === customer.id"
                        (click)="toggleActive(customer)"
                        [title]="customer.isActive ? 'Khóa tài khoản' : 'Mở khóa tài khoản'"
                      >
                        <span class="material-icons">{{ customer.isActive ? 'lock' : 'lock_open' }}</span>
                        {{ customer.isActive ? 'Khóa' : 'Mở khóa' }}
                      </button>
                      <button class="action-btn view-btn" title="Xem chi tiết" (click)="viewDetail(customer)">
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

      <!-- Detail Modal -->
      @if (selectedCustomer) {
        <div class="modal-overlay" (click)="closeDetail()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>Chi tiết khách hàng</h2>
              <button class="close-btn" (click)="closeDetail()"><span class="material-icons">close</span></button>
            </div>
            <div class="modal-body">
              <div class="customer-detail-header">
                <div class="big-avatar">{{ getInitials(selectedCustomer.fullName) }}</div>
                <div>
                  <h3>{{ selectedCustomer.fullName }}</h3>
                  <span class="customer-type type-{{ selectedCustomer.customerType }}">
                    {{ getCustomerTypeLabel(selectedCustomer.customerType) }}
                  </span>
                </div>
              </div>
              <div class="detail-grid">
                <div class="detail-row"><span class="dlabel">Email</span><span>{{ selectedCustomer.email }}</span></div>
                <div class="detail-row"><span class="dlabel">Điện thoại</span><span>{{ selectedCustomer.phone || 'Chưa cập nhật' }}</span></div>
                <div class="detail-row"><span class="dlabel">Địa chỉ</span><span>{{ selectedCustomer.address || 'Chưa cập nhật' }}</span></div>
                <div class="detail-row"><span class="dlabel">Tổng chi tiêu</span><span class="text-danger font-bold">{{ formatPrice(selectedCustomer.totalSpent) }}</span></div>
                <div class="detail-row"><span class="dlabel">Điểm tích lũy</span><span>{{ selectedCustomer.loyaltyPoints }} điểm</span></div>
                <div class="detail-row">
                  <span class="dlabel">Trạng thái</span>
                  <span class="status" [class.active]="selectedCustomer.isActive" [class.inactive]="!selectedCustomer.isActive">
                    {{ selectedCustomer.isActive ? 'Hoạt động' : 'Bị khóa' }}
                  </span>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" (click)="closeDetail()">Đóng</button>
              <button
                class="btn"
                [class.btn-danger]="selectedCustomer.isActive"
                [class.btn-success]="!selectedCustomer.isActive"
                (click)="toggleActive(selectedCustomer); closeDetail()"
              >
                <span class="material-icons">{{ selectedCustomer.isActive ? 'lock' : 'lock_open' }}</span>
                {{ selectedCustomer.isActive ? 'Khóa tài khoản' : 'Mở khóa tài khoản' }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .toolbar {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .search-box-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      background: white;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 8px 14px;
      flex: 1;
      max-width: 300px;
    }

    .search-box-wrap .material-icons { color: var(--text-light); font-size: 20px; }
    .search-box-wrap input { border: none; outline: none; font-size: 14px; width: 100%; }

    .filter-wrap { display: flex; gap: 10px; }

    .filter-wrap select {
      padding: 9px 14px; border: 1px solid var(--border-color);
      border-radius: 8px; background: white; font-size: 14px;
    }

    .count-info { font-size: 13px; color: var(--text-secondary); white-space: nowrap; }

    .table-container {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .data-table { width: 100%; border-collapse: collapse; }

    .data-table th, .data-table td {
      padding: 14px 16px;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
    }

    .data-table th {
      background: #f8fafc;
      font-weight: 600;
      font-size: 12px;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .data-table tbody tr:hover { background: #f8fafc; }

    .id-cell { color: var(--text-secondary); font-size: 13px; }

    .customer-name-cell {
      display: flex; align-items: center; gap: 10px;
    }

    .avatar-sm {
      width: 34px; height: 34px; border-radius: 50%;
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      color: white; display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-weight: 700; flex-shrink: 0;
    }

    .customer-name { font-weight: 500; }

    .customer-type {
      padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;
    }
    .type-regular { background: #f1f5f9; color: var(--text-secondary); }
    .type-silver { background: #e2e8f0; color: #475569; }
    .type-gold { background: rgba(245, 158, 11, 0.2); color: #b45309; }
    .type-platinum { background: rgba(139, 92, 246, 0.2); color: #7c3aed; }

    .spent-cell { font-weight: 600; color: var(--danger); }

    .points-badge {
      display: flex; align-items: center; gap: 4px;
      font-size: 13px; color: var(--warning); font-weight: 600;
    }
    .points-badge .material-icons { font-size: 16px; }

    .status {
      display: inline-flex; align-items: center;
      padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;
    }
    .status.active { background: rgba(16, 185, 129, 0.12); color: var(--success); }
    .status.inactive { background: rgba(239, 68, 68, 0.12); color: var(--danger); }

    .actions { display: flex; gap: 8px; }

    .toggle-btn {
      display: flex; align-items: center; gap: 6px;
      padding: 7px 14px; border-radius: 8px; border: none; cursor: pointer;
      font-size: 13px; font-weight: 600; transition: all 0.2s;
    }
    .toggle-btn .material-icons { font-size: 16px; }
    .toggle-btn:disabled { opacity: 0.6; cursor: wait; }

    .lock-btn { background: #fee2e2; color: var(--danger); }
    .lock-btn:hover:not(:disabled) { background: var(--danger); color: white; }

    .unlock-btn { background: #dcfce7; color: var(--success); }
    .unlock-btn:hover:not(:disabled) { background: var(--success); color: white; }

    .action-btn {
      width: 34px; height: 34px; border: none; border-radius: 8px;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
    }
    .action-btn .material-icons { font-size: 16px; }
    .view-btn { background: #dbeafe; color: var(--primary); }

    .loading-cell, .empty-cell {
      text-align: center; padding: 60px !important; color: var(--text-secondary);
    }
    .loading-inner { display: flex; align-items: center; justify-content: center; gap: 12px; }
    .spinner {
      width: 24px; height: 24px; border: 3px solid var(--border-color);
      border-top-color: var(--primary); border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* Modal */
    .modal-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.5);
      display: flex; align-items: center; justify-content: center; z-index: 1000;
    }
    .modal { background: white; border-radius: 16px; width: 100%; max-width: 480px; }
    .modal-header {
      display: flex; justify-content: space-between; align-items: center;
      padding: 20px 24px; border-bottom: 1px solid var(--border-color);
    }
    .modal-header h2 { font-size: 18px; margin: 0; }
    .close-btn { background: none; border: none; cursor: pointer; color: var(--text-secondary); }
    .modal-body { padding: 24px; }
    .modal-footer {
      display: flex; justify-content: flex-end; gap: 12px;
      padding: 20px 24px; border-top: 1px solid var(--border-color);
    }

    .customer-detail-header {
      display: flex; align-items: center; gap: 16px; margin-bottom: 24px;
    }
    .big-avatar {
      width: 56px; height: 56px; border-radius: 50%;
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      color: white; display: flex; align-items: center; justify-content: center;
      font-size: 22px; font-weight: 700; flex-shrink: 0;
    }
    .customer-detail-header h3 { margin: 0 0 6px; font-size: 20px; }

    .detail-grid { display: flex; flex-direction: column; gap: 0; }
    .detail-row {
      display: flex; align-items: center;
      padding: 12px 0; border-bottom: 1px solid var(--border-color);
      font-size: 14px;
    }
    .dlabel { width: 130px; color: var(--text-secondary); font-weight: 500; }

    .text-danger { color: var(--danger); }
    .font-bold { font-weight: 700; }

    .btn-success { background: var(--success); color: white; border: none; }
    .btn-danger { background: var(--danger); color: white; border: none; }
  `]
})
/**
 * CUSTOMER MANAGEMENT COMPONENT - Quản lý khách hàng
 * Chức năng: Hiển thị danh sách KH, lọc, tìm kiếm, khóa/mở tài khoản, xem chi tiết
 */
export class CustomerManagementComponent implements OnInit {
  customers = signal<User[]>([]);
  filteredCustomers = signal<User[]>([]);
  loading = signal(true);

  selectedCustomer: User | null = null;
  togglingId: number | null = null;

  searchTerm = '';
  filterType = '';
  filterStatus = '';

  constructor(private http: HttpClient) { }

  ngOnInit(): void { this.loadCustomers(); }

  loadCustomers(): void {
    this.loading.set(true);
    this.http.get<User[]>(`${environment.apiUrl}/users`).subscribe({
      next: (customers) => {
        this.customers.set(customers);
        this.filteredCustomers.set(customers);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  filterCustomers(): void {
    let result = this.customers();
    if (this.searchTerm) {
      const q = this.searchTerm.toLowerCase();
      result = result.filter(c =>
        c.fullName?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.phone?.includes(q)
      );
    }
    if (this.filterType) result = result.filter(c => c.customerType === this.filterType);
    if (this.filterStatus === 'active') result = result.filter(c => c.isActive);
    if (this.filterStatus === 'inactive') result = result.filter(c => !c.isActive);
    this.filteredCustomers.set(result);
  }

  /** Khóa/mở tài khoản khách hàng */
  toggleActive(customer: User): void {
    const action = customer.isActive ? 'khóa' : 'mở khóa';
    if (!confirm(`Bạn có chắc muốn ${action} tài khoản của "${customer.fullName}"?`)) return;

    this.togglingId = customer.id;

    this.http.patch(`${environment.apiUrl}/users/${customer.id}/toggle-active`, {}).subscribe({
      next: (updated: any) => {
        // Cập nhật lại trong danh sách
        this.customers.update(list =>
          list.map(c => c.id === customer.id ? { ...c, isActive: !c.isActive } : c)
        );
        this.filterCustomers();
        this.togglingId = null;
      },
      error: () => {
        this.togglingId = null;
        alert(`Không thể ${action} tài khoản. Vui lòng thử lại.`);
      },
    });
  }

  viewDetail(customer: User): void {
    this.selectedCustomer = customer;
  }

  closeDetail(): void {
    this.selectedCustomer = null;
  }

  getInitials(name: string): string {
    return (name || 'K').split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }

  getCustomerTypeLabel(type: string): string {
    const labels: Record<string, string> = {
      regular: 'Thường', silver: '🥈 Bạc', gold: '🥇 Vàng', platinum: '💎 Platinum',
    };
    return labels[type] || type;
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }
}
