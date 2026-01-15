import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '@environments/environment';
import { User } from '../../../core/models';

@Component({
    selector: 'app-customer-management',
    standalone: true,
    template: `
    <div class="customer-management">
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
            </tr>
          </thead>
          <tbody>
            @if (loading()) {
              <tr>
                <td colspan="8" class="loading-cell">Đang tải...</td>
              </tr>
            } @else if (customers().length === 0) {
              <tr>
                <td colspan="8" class="empty-cell">Không có khách hàng nào</td>
              </tr>
            } @else {
              @for (customer of customers(); track customer.id) {
                <tr>
                  <td>{{ customer.id }}</td>
                  <td>
                    <span class="customer-name">{{ customer.fullName }}</span>
                  </td>
                  <td>{{ customer.email }}</td>
                  <td>{{ customer.phone || '-' }}</td>
                  <td>
                    <span class="customer-type type-{{ customer.customerType }}">
                      {{ getCustomerTypeLabel(customer.customerType) }}
                    </span>
                  </td>
                  <td>{{ formatPrice(customer.totalSpent) }}</td>
                  <td>{{ customer.loyaltyPoints }} điểm</td>
                  <td>
                    <span class="status" [class.active]="customer.isActive" [class.inactive]="!customer.isActive">
                      {{ customer.isActive ? 'Hoạt động' : 'Bị khóa' }}
                    </span>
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

    .customer-name {
      font-weight: 500;
    }

    .customer-type {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .type-regular { background: #f1f5f9; color: var(--text-secondary); }
    .type-silver { background: #e2e8f0; color: #475569; }
    .type-gold { background: rgba(245, 158, 11, 0.2); color: #b45309; }
    .type-platinum { background: rgba(139, 92, 246, 0.2); color: #7c3aed; }

    .status {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .status.active {
      background: rgba(16, 185, 129, 0.1);
      color: var(--success);
    }

    .status.inactive {
      background: rgba(239, 68, 68, 0.1);
      color: var(--danger);
    }

    .loading-cell, .empty-cell {
      text-align: center;
      padding: 40px !important;
      color: var(--text-secondary);
    }
  `]
})
export class CustomerManagementComponent implements OnInit {
    customers = signal<User[]>([]);
    loading = signal(true);

    constructor(private http: HttpClient) { }

    ngOnInit(): void {
        this.loadCustomers();
    }

    loadCustomers(): void {
        this.loading.set(true);
        this.http.get<User[]>(`${environment.apiUrl}/users`).subscribe({
            next: (customers) => {
                this.customers.set(customers);
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
            },
        });
    }

    getCustomerTypeLabel(type: string): string {
        const labels: Record<string, string> = {
            regular: 'Thường',
            silver: 'Bạc',
            gold: 'Vàng',
            platinum: 'Platinum',
        };
        return labels[type] || type;
    }

    formatPrice(price: number): string {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(price);
    }
}
