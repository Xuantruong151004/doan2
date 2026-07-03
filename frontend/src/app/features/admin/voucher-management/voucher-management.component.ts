import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { VoucherService } from '../../../core/services/voucher.service';
import { Voucher, VoucherType } from '../../../core/models';

@Component({
  selector: 'app-voucher-management',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="voucher-management">
      <!-- Toolbar -->
      <div class="toolbar">
        <div class="search-box">
          <span class="material-icons">search</span>
          <input type="text" placeholder="Tìm kiếm voucher..." [(ngModel)]="searchQuery" (keyup.enter)="loadVouchers()">
        </div>
        <button class="btn btn-primary" (click)="openAddModal()">
          <span class="material-icons">add</span>
          Thêm voucher
        </button>
      </div>

      <!-- Stats Cards -->
      <div class="stats-row">
        <div class="stat-card">
          <span class="material-icons stat-icon total">confirmation_number</span>
          <div>
            <div class="stat-value">{{ vouchers().length }}</div>
            <div class="stat-label">Tổng voucher</div>
          </div>
        </div>
        <div class="stat-card">
          <span class="material-icons stat-icon active">check_circle</span>
          <div>
            <div class="stat-value">{{ getActiveCount() }}</div>
            <div class="stat-label">Đang hoạt động</div>
          </div>
        </div>
        <div class="stat-card">
          <span class="material-icons stat-icon expired">schedule</span>
          <div>
            <div class="stat-value">{{ getExpiredCount() }}</div>
            <div class="stat-label">Đã hết hạn</div>
          </div>
        </div>
      </div>

      <!-- Vouchers Table -->
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Mã</th>
              <th>Tên voucher</th>
              <th>Loại</th>
              <th>Giá trị</th>
              <th>Sử dụng</th>
              <th>Thời hạn</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            @if (loading()) {
              <tr>
                <td colspan="9" class="loading-cell">Đang tải...</td>
              </tr>
            } @else if (vouchers().length === 0) {
              <tr>
                <td colspan="9" class="empty-cell">
                  <span class="material-icons empty-icon">local_offer</span>
                  <div>Chưa có voucher nào</div>
                </td>
              </tr>
            } @else {
              @for (voucher of vouchers(); track voucher.id) {
                <tr>
                  <td>{{ voucher.id }}</td>
                  <td>
                    <span class="voucher-code">{{ voucher.code }}</span>
                  </td>
                  <td>
                    <div class="voucher-name">{{ voucher.name }}</div>
                    @if (voucher.description) {
                      <div class="voucher-desc">{{ voucher.description }}</div>
                    }
                  </td>
                  <td>
                    <span class="type-badge" [class]="'type-' + voucher.type">
                      {{ getTypeLabel(voucher.type) }}
                    </span>
                  </td>
                  <td>
                    <div class="value-display">
                      @if (voucher.type === 'percentage') {
                        <span class="value-main">{{ voucher.value }}%</span>
                        @if (voucher.maxDiscountAmount) {
                          <span class="value-sub">Tối đa {{ formatCompact(voucher.maxDiscountAmount) }}</span>
                        }
                      } @else if (voucher.type === 'fixed_amount') {
                        <span class="value-main">{{ formatPrice(voucher.value) }}</span>
                      } @else {
                        <span class="value-main">Miễn phí ship</span>
                      }
                    </div>
                  </td>
                  <td>
                    <div class="usage-display">
                      <span class="usage-count">{{ voucher.usedCount }}/{{ voucher.usageLimit }}</span>
                      <div class="usage-bar">
                        <div class="usage-fill" [style.width.%]="getUsagePercent(voucher)"></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div class="date-range">
                      <span>{{ formatDate(voucher.startDate) }}</span>
                      <span class="date-sep">→</span>
                      <span>{{ formatDate(voucher.endDate) }}</span>
                    </div>
                  </td>
                  <td>
                    <button
                      class="status-toggle"
                      [class.active]="voucher.isActive"
                      [class.inactive]="!voucher.isActive"
                      (click)="toggleActive(voucher)"
                      [title]="voucher.isActive ? 'Nhấn để tắt' : 'Nhấn để bật'"
                    >
                      <span class="toggle-dot"></span>
                      {{ voucher.isActive ? 'Hoạt động' : 'Tắt' }}
                    </button>
                  </td>
                  <td>
                    <div class="actions">
                      <button class="action-btn edit" title="Sửa" (click)="openEditModal(voucher)">
                        <span class="material-icons">edit</span>
                      </button>
                      <button class="action-btn delete" title="Xóa" (click)="deleteVoucher(voucher.id)">
                        <span class="material-icons">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            }
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      @if (totalPages() > 1) {
        <div class="pagination">
          <button class="btn btn-secondary btn-sm" [disabled]="currentPage() === 1" (click)="goToPage(currentPage() - 1)">
            <span class="material-icons">chevron_left</span>
          </button>
          <span>Trang {{ currentPage() }} / {{ totalPages() }}</span>
          <button class="btn btn-secondary btn-sm" [disabled]="currentPage() === totalPages()" (click)="goToPage(currentPage() + 1)">
            <span class="material-icons">chevron_right</span>
          </button>
        </div>
      }

      <!-- Add/Edit Voucher Modal -->
      @if (showModal) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>
                <span class="material-icons">{{ isEditMode ? 'edit' : 'add_circle' }}</span>
                {{ isEditMode ? 'Chỉnh sửa voucher' : 'Thêm voucher mới' }}
              </h2>
              <button class="close-btn" (click)="closeModal()">
                <span class="material-icons">close</span>
              </button>
            </div>
            <div class="modal-body">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Mã voucher *</label>
                  <input type="text" class="form-control" [(ngModel)]="editVoucher.code"
                    placeholder="VD: SALE50" style="text-transform: uppercase;">
                </div>
                <div class="form-group">
                  <label class="form-label">Tên voucher *</label>
                  <input type="text" class="form-control" [(ngModel)]="editVoucher.name"
                    placeholder="VD: Giảm 50% đơn hàng">
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Mô tả</label>
                <textarea class="form-control" [(ngModel)]="editVoucher.description" rows="2"
                  placeholder="Mô tả chi tiết voucher..."></textarea>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Loại giảm giá *</label>
                  <select class="form-control" [(ngModel)]="editVoucher.type">
                    <option value="percentage">Giảm theo %</option>
                    <option value="fixed_amount">Giảm số tiền cố định</option>
                    <option value="free_shipping">Miễn phí vận chuyển</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">
                    Giá trị * {{ editVoucher.type === 'percentage' ? '(%)' : '(VNĐ)' }}
                  </label>
                  <input type="number" class="form-control" [(ngModel)]="editVoucher.value"
                    [placeholder]="editVoucher.type === 'percentage' ? 'VD: 50' : 'VD: 100000'"
                    [disabled]="editVoucher.type === 'free_shipping'">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Đơn tối thiểu (VNĐ)</label>
                  <input type="number" class="form-control" [(ngModel)]="editVoucher.minOrderAmount"
                    placeholder="0">
                </div>
                <div class="form-group">
                  <label class="form-label">Giảm tối đa (VNĐ)</label>
                  <input type="number" class="form-control" [(ngModel)]="editVoucher.maxDiscountAmount"
                    placeholder="Không giới hạn">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Giới hạn tổng lượt dùng</label>
                  <input type="number" class="form-control" [(ngModel)]="editVoucher.usageLimit"
                    placeholder="VD: 100">
                </div>
                <div class="form-group">
                  <label class="form-label">Giới hạn/người</label>
                  <input type="number" class="form-control" [(ngModel)]="editVoucher.userUsageLimit"
                    placeholder="VD: 1">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Ngày bắt đầu *</label>
                  <input type="datetime-local" class="form-control" [(ngModel)]="startDateStr">
                </div>
                <div class="form-group">
                  <label class="form-label">Ngày kết thúc *</label>
                  <input type="datetime-local" class="form-control" [(ngModel)]="endDateStr">
                </div>
              </div>

              <div class="form-group">
                <label class="checkbox-label">
                  <input type="checkbox" [(ngModel)]="editVoucher.isActive">
                  Kích hoạt ngay
                </label>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" (click)="closeModal()">Hủy</button>
              <button class="btn btn-primary" (click)="saveVoucher()" [disabled]="saving">
                {{ saving ? 'Đang lưu...' : (isEditMode ? 'Cập nhật' : 'Thêm voucher') }}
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
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .search-box {
      display: flex;
      align-items: center;
      background: white;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 0 12px;
      width: 300px;
    }

    .search-box input {
      flex: 1;
      padding: 10px;
      border: none;
      outline: none;
    }

    /* Stats Cards */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 16px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }

    .stat-icon.total {
      background: rgba(59, 130, 246, 0.1);
      color: #3b82f6;
    }

    .stat-icon.active {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .stat-icon.expired {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .stat-label {
      font-size: 13px;
      color: var(--text-secondary);
    }

    /* Table */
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

    .data-table tbody tr:hover {
      background: #f8fafc;
    }

    .voucher-code {
      background: linear-gradient(135deg, #eef2ff, #e0e7ff);
      color: #4338ca;
      padding: 4px 10px;
      border-radius: 6px;
      font-weight: 700;
      font-size: 12px;
      letter-spacing: 0.5px;
      font-family: 'Roboto Mono', monospace;
    }

    .voucher-name {
      font-weight: 500;
      font-size: 14px;
    }

    .voucher-desc {
      font-size: 12px;
      color: var(--text-light);
      margin-top: 2px;
      max-width: 200px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .type-badge {
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }

    .type-badge.type-percentage {
      background: rgba(249, 115, 22, 0.1);
      color: #ea580c;
    }

    .type-badge.type-fixed_amount {
      background: rgba(59, 130, 246, 0.1);
      color: #2563eb;
    }

    .type-badge.type-free_shipping {
      background: rgba(16, 185, 129, 0.1);
      color: #059669;
    }

    .value-display {
      display: flex;
      flex-direction: column;
    }

    .value-main {
      font-weight: 600;
      font-size: 14px;
      color: var(--text-primary);
    }

    .value-sub {
      font-size: 11px;
      color: var(--text-secondary);
    }

    /* Usage Bar */
    .usage-display {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 80px;
    }

    .usage-count {
      font-size: 13px;
      font-weight: 500;
    }

    .usage-bar {
      width: 100%;
      height: 4px;
      background: #e5e7eb;
      border-radius: 2px;
      overflow: hidden;
    }

    .usage-fill {
      height: 100%;
      background: linear-gradient(90deg, #3b82f6, #6366f1);
      border-radius: 2px;
      transition: width 0.3s;
    }

    /* Date */
    .date-range {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 12px;
      color: var(--text-secondary);
    }

    .date-sep {
      color: var(--text-light);
      font-size: 10px;
    }

    /* Status Toggle */
    .status-toggle {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 20px;
      border: none;
      cursor: pointer;
      font-size: 12px;
      font-weight: 500;
      transition: all 0.2s;
    }

    .status-toggle.active {
      background: rgba(16, 185, 129, 0.1);
      color: #059669;
    }

    .status-toggle.inactive {
      background: rgba(107, 114, 128, 0.1);
      color: #6b7280;
    }

    .toggle-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      transition: background 0.2s;
    }

    .status-toggle.active .toggle-dot {
      background: #10b981;
    }

    .status-toggle.inactive .toggle-dot {
      background: #9ca3af;
    }

    .status-toggle:hover {
      opacity: 0.8;
    }

    /* Actions */
    .actions {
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

    .action-btn .material-icons {
      font-size: 18px;
    }

    .action-btn.edit {
      background: rgba(37, 99, 235, 0.1);
      color: var(--primary);
    }

    .action-btn.edit:hover {
      background: rgba(37, 99, 235, 0.2);
    }

    .action-btn.delete {
      background: rgba(239, 68, 68, 0.1);
      color: var(--danger);
    }

    .action-btn.delete:hover {
      background: rgba(239, 68, 68, 0.2);
    }

    .loading-cell, .empty-cell {
      text-align: center;
      padding: 40px !important;
      color: var(--text-secondary);
    }

    .empty-icon {
      font-size: 48px;
      color: var(--text-light);
      margin-bottom: 8px;
    }

    .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      margin-top: 24px;
    }

    /* Modal */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal {
      background: white;
      border-radius: 12px;
      width: 100%;
      max-width: 700px;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 24px;
      border-bottom: 1px solid var(--border-color);
    }

    .modal-header h2 {
      font-size: 18px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .modal-header h2 .material-icons {
      font-size: 22px;
      color: var(--primary);
    }

    .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-secondary);
      padding: 4px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .close-btn:hover {
      background: var(--bg-secondary);
    }

    .modal-body {
      padding: 24px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      padding: 20px 24px;
      border-top: 1px solid var(--border-color);
    }

    .checkbox-label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      font-weight: 500;
    }

    .checkbox-label input {
      width: 18px;
      height: 18px;
    }
  `]
})
/**
 * VOUCHER MANAGEMENT COMPONENT - Quản lý voucher (Admin)
 * Chức năng: Hiển thị danh sách voucher, thêm/sửa/xóa, toggle trạng thái, phân trang, tìm kiếm
 */
export class VoucherManagementComponent implements OnInit {
  vouchers = signal<Voucher[]>([]);
  loading = signal(true);
  currentPage = signal(1);
  totalPages = signal(1);
  searchQuery = '';
  showModal = false;
  isEditMode = false;
  saving = false;
  editingVoucherId: number | null = null;

  // Form data
  editVoucher: Partial<Voucher> = this.getEmptyVoucher();
  startDateStr = '';          // Binding cho input datetime-local
  endDateStr = '';

  constructor(private voucherService: VoucherService) { }

  ngOnInit(): void {
    this.loadVouchers();
  }

  getEmptyVoucher(): Partial<Voucher> {
    return {
      code: '', name: '', description: '',
      type: 'percentage' as VoucherType,
      value: 0, minOrderAmount: 0, maxDiscountAmount: undefined,
      usageLimit: 100, userUsageLimit: 1, isActive: true,
    };
  }

  loadVouchers(): void {
    this.loading.set(true);
    this.voucherService.getAll({
      page: this.currentPage(),
      limit: 10,
      search: this.searchQuery || undefined,
    }).subscribe({
      next: (response) => {
        this.vouchers.set(response.data);
        this.totalPages.set(response.meta?.totalPages || 1);
        this.loading.set(false);
      },
      error: () => { this.loading.set(false); },
    });
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
    this.loadVouchers();
  }

  // ========== Stats ==========

  getActiveCount(): number {
    return this.vouchers().filter(v => v.isActive && new Date(v.endDate) >= new Date()).length;
  }

  getExpiredCount(): number {
    return this.vouchers().filter(v => new Date(v.endDate) < new Date()).length;
  }

  getUsagePercent(v: Voucher): number {
    if (!v.usageLimit) return 0;
    return Math.min(100, (v.usedCount / v.usageLimit) * 100);
  }

  // ========== Type Label ==========

  getTypeLabel(type: VoucherType): string {
    switch (type) {
      case 'percentage': return 'Phần trăm';
      case 'fixed_amount': return 'Số tiền';
      case 'free_shipping': return 'Free Ship';
      default: return type;
    }
  }

  // ========== Modal ==========

  openAddModal(): void {
    this.isEditMode = false;
    this.editingVoucherId = null;
    this.editVoucher = this.getEmptyVoucher();
    this.startDateStr = this.toLocalDatetime(new Date());
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    this.endDateStr = this.toLocalDatetime(nextMonth);
    this.showModal = true;
  }

  openEditModal(voucher: Voucher): void {
    this.isEditMode = true;
    this.editingVoucherId = voucher.id;
    this.editVoucher = { ...voucher };
    this.startDateStr = this.toLocalDatetime(new Date(voucher.startDate));
    this.endDateStr = this.toLocalDatetime(new Date(voucher.endDate));
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editVoucher = this.getEmptyVoucher();
  }

  saveVoucher(): void {
    if (!this.editVoucher.code || !this.editVoucher.name) {
      alert('Vui lòng nhập mã và tên voucher');
      return;
    }
    if (!this.startDateStr || !this.endDateStr) {
      alert('Vui lòng chọn ngày bắt đầu và kết thúc');
      return;
    }

    this.saving = true;

    const data: any = {
      ...this.editVoucher,
      code: this.editVoucher.code!.toUpperCase(),
      startDate: new Date(this.startDateStr).toISOString(),
      endDate: new Date(this.endDateStr).toISOString(),
    };

    if (this.isEditMode && this.editingVoucherId) {
      this.voucherService.update(this.editingVoucherId, data).subscribe({
        next: () => {
          this.saving = false;
          this.closeModal();
          this.loadVouchers();
          alert('Cập nhật voucher thành công!');
        },
        error: (err) => {
          this.saving = false;
          alert(err.error?.message || 'Đã có lỗi xảy ra khi cập nhật voucher');
        },
      });
    } else {
      this.voucherService.create(data).subscribe({
        next: () => {
          this.saving = false;
          this.closeModal();
          this.loadVouchers();
          alert('Thêm voucher thành công!');
        },
        error: (err) => {
          this.saving = false;
          alert(err.error?.message || 'Đã có lỗi xảy ra khi thêm voucher');
        },
      });
    }
  }

  // ========== Toggle Active ==========

  toggleActive(voucher: Voucher): void {
    this.voucherService.update(voucher.id, { isActive: !voucher.isActive }).subscribe({
      next: () => this.loadVouchers(),
      error: () => alert('Không thể cập nhật trạng thái'),
    });
  }

  // ========== Delete ==========

  deleteVoucher(id: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa voucher này?')) {
      this.voucherService.delete(id).subscribe({
        next: () => this.loadVouchers(),
        error: () => alert('Không thể xóa voucher'),
      });
    }
  }

  // ========== Helpers ==========

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }

  formatCompact(amount: number): string {
    if (amount >= 1000000) return (amount / 1000000).toFixed(0) + 'tr';
    if (amount >= 1000) return (amount / 1000).toFixed(0) + 'k';
    return amount.toLocaleString('vi-VN') + 'đ';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric',
    });
  }

  /** Chuyển Date → string cho input datetime-local */
  private toLocalDatetime(date: Date): string {
    const d = new Date(date);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  }
}
