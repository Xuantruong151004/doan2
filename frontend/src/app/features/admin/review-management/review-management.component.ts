import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Review } from '../../../core/models';

@Component({
  selector: 'app-review-management',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="review-management">
      <!-- Toolbar -->
      <div class="toolbar">
        <div class="filters">
          <select [(ngModel)]="filterStatus" (change)="loadReviews()">
            <option value="">Tất cả đánh giá</option>
            <option value="pending">Chờ duyệt</option>
            <option value="approved">Đã duyệt</option>
          </select>
          <select [(ngModel)]="filterRating" (change)="loadReviews()">
            <option value="">Tất cả sao</option>
            <option value="5">5 sao</option>
            <option value="4">4 sao</option>
            <option value="3">3 sao</option>
            <option value="2">2 sao</option>
            <option value="1">1 sao</option>
          </select>
        </div>
        <div class="toolbar-stats">
          <span class="stat-chip pending">
            <span class="material-icons">pending</span>
            {{ pendingCount() }} chờ duyệt
          </span>
        </div>
      </div>

      <!-- Table -->
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Khách hàng</th>
              <th>Đánh giá</th>
              <th>Nội dung</th>
              <th>Ngày</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            @if (loading()) {
              <tr><td colspan="7" class="loading-cell">Đang tải...</td></tr>
            } @else if (reviews().length === 0) {
              <tr><td colspan="7" class="empty-cell">
                <span class="material-icons">rate_review</span>
                <p>Không có đánh giá nào</p>
              </td></tr>
            } @else {
              @for (review of reviews(); track review.id) {
                <tr>
                  <td>
                    <div class="product-info">
                      <span class="product-name">{{ review.product?.name || 'Sản phẩm #' + review.productId }}</span>
                    </div>
                  </td>
                  <td>
                    <div class="user-info">
                      <span class="user-name">{{ review.user?.fullName || 'Khách hàng' }}</span>
                      <span class="user-email">{{ review.user?.email }}</span>
                    </div>
                  </td>
                  <td>
                    <div class="rating-display">
                      <span class="stars">{{ getStars(review.rating) }}</span>
                      <span class="rating-num">{{ review.rating }}/5</span>
                    </div>
                  </td>
                  <td>
                    <div class="review-content">
                      @if (review.title) { <strong>{{ review.title }}</strong> }
                      <p>{{ review.comment || '(Không có nội dung)' }}</p>
                      @if (review.adminResponse) {
                        <div class="admin-response-preview">
                          <span class="material-icons">reply</span>
                          <em>{{ review.adminResponse }}</em>
                        </div>
                      }
                    </div>
                  </td>
                  <td>{{ formatDate(review.createdAt) }}</td>
                  <td>
                    <span class="status-badge" [class.approved]="review.isApproved" [class.pending]="!review.isApproved">
                      {{ review.isApproved ? 'Đã duyệt' : 'Chờ duyệt' }}
                    </span>
                    @if (review.isVerifiedPurchase) {
                      <span class="verified-badge">✓ Đã mua</span>
                    }
                  </td>
                  <td>
                    <div class="actions">
                      @if (!review.isApproved) {
                        <button class="action-btn approve" title="Duyệt" (click)="approveReview(review.id)">
                          <span class="material-icons">check_circle</span>
                        </button>
                      } @else {
                        <button class="action-btn reject" title="Ẩn" (click)="rejectReview(review.id)">
                          <span class="material-icons">unpublished</span>
                        </button>
                      }
                      <button class="action-btn reply" title="Phản hồi" (click)="openReplyModal(review)">
                        <span class="material-icons">reply</span>
                      </button>
                      <button class="action-btn delete" title="Xóa" (click)="deleteReview(review.id)">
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

      <!-- Reply Modal -->
      @if (showReplyModal) {
        <div class="modal-overlay" (click)="closeReplyModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>Phản hồi đánh giá</h2>
              <button class="close-btn" (click)="closeReplyModal()">
                <span class="material-icons">close</span>
              </button>
            </div>
            <div class="modal-body">
              @if (selectedReview) {
                <div class="review-summary">
                  <div class="rating-display">
                    <span class="stars">{{ getStars(selectedReview.rating) }}</span>
                    <strong>{{ selectedReview.user?.fullName }}</strong>
                  </div>
                  <p class="review-text">{{ selectedReview.comment }}</p>
                </div>
              }
              <div class="form-group">
                <label class="form-label">Phản hồi của Admin</label>
                <textarea class="form-control" [(ngModel)]="replyText" rows="4"
                  placeholder="Nhập phản hồi của bạn..."></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" (click)="closeReplyModal()">Hủy</button>
              <button class="btn btn-primary" (click)="submitReply()" [disabled]="!replyText.trim() || saving">
                {{ saving ? 'Đang gửi...' : 'Gửi phản hồi' }}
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
      gap: 16px;
    }

    .filters {
      display: flex;
      gap: 12px;
    }

    .filters select {
      padding: 10px 16px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      background: white;
      font-size: 14px;
    }

    .toolbar-stats {
      display: flex;
      gap: 10px;
    }

    .stat-chip {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
    }

    .stat-chip .material-icons { font-size: 16px; }
    .stat-chip.pending { background: #fff7ed; color: #ea580c; }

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
      vertical-align: top;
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

    .product-name { font-weight: 500; font-size: 13px; }

    .user-info { display: flex; flex-direction: column; gap: 2px; }
    .user-name { font-weight: 500; font-size: 13px; }
    .user-email { font-size: 12px; color: var(--text-secondary); }

    .rating-display { display: flex; align-items: center; gap: 6px; }
    .stars { color: #f59e0b; font-size: 14px; }
    .rating-num { font-size: 12px; color: var(--text-secondary); font-weight: 500; }

    .review-content { max-width: 300px; }
    .review-content strong { display: block; font-size: 13px; margin-bottom: 4px; }
    .review-content p { font-size: 13px; color: var(--text-secondary); margin: 0; line-height: 1.5; }

    .admin-response-preview {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      margin-top: 8px;
      padding: 8px;
      background: #f0f9ff;
      border-radius: 6px;
      font-size: 12px;
      color: var(--primary);
    }

    .admin-response-preview .material-icons { font-size: 14px; flex-shrink: 0; margin-top: 1px; }

    .status-badge {
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
      display: inline-block;
    }

    .status-badge.approved { background: #dcfce7; color: #16a34a; }
    .status-badge.pending { background: #fff7ed; color: #ea580c; }

    .verified-badge {
      display: inline-block;
      margin-top: 4px;
      font-size: 11px;
      color: var(--primary);
      font-weight: 600;
    }

    .actions { display: flex; gap: 6px; }

    .action-btn {
      width: 34px; height: 34px;
      border: none; border-radius: 8px;
      cursor: pointer; display: flex;
      align-items: center; justify-content: center;
    }

    .action-btn .material-icons { font-size: 16px; }
    .action-btn.approve { background: #dcfce7; color: #16a34a; }
    .action-btn.reject { background: #fff7ed; color: #ea580c; }
    .action-btn.reply { background: #dbeafe; color: var(--primary); }
    .action-btn.delete { background: #fee2e2; color: var(--danger); }

    .loading-cell, .empty-cell {
      text-align: center; padding: 60px !important; color: var(--text-secondary);
    }

    .empty-cell .material-icons { font-size: 48px; display: block; margin-bottom: 12px; color: var(--text-light); }
    .empty-cell p { margin: 0; font-size: 15px; }

    .pagination {
      display: flex; justify-content: center; align-items: center;
      gap: 16px; margin-top: 24px;
    }

    /* Modal */
    .modal-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.5);
      display: flex; align-items: center; justify-content: center; z-index: 1000;
    }

    .modal {
      background: white; border-radius: 16px;
      width: 100%; max-width: 560px;
    }

    .modal-header {
      display: flex; justify-content: space-between; align-items: center;
      padding: 20px 24px; border-bottom: 1px solid var(--border-color);
    }

    .modal-header h2 { font-size: 18px; margin: 0; }

    .close-btn {
      background: none; border: none; cursor: pointer; color: var(--text-secondary);
    }

    .modal-body { padding: 24px; }

    .review-summary {
      background: #f8fafc; border-radius: 10px; padding: 16px;
      margin-bottom: 20px;
    }

    .review-text { font-size: 14px; color: var(--text-secondary); margin: 8px 0 0; }

    .modal-footer {
      display: flex; justify-content: flex-end; gap: 12px;
      padding: 20px 24px; border-top: 1px solid var(--border-color);
    }
  `]
})
export class ReviewManagementComponent implements OnInit {
  private readonly apiUrl = `${environment.apiUrl}/reviews`;
  reviews = signal<any[]>([]);
  loading = signal(true);
  currentPage = signal(1);
  totalPages = signal(1);
  pendingCount = signal(0);

  filterStatus = '';
  filterRating = '';
  showReplyModal = false;
  selectedReview: any = null;
  replyText = '';
  saving = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void { this.loadReviews(); }

  loadReviews(): void {
    this.loading.set(true);
    const params: any = { page: this.currentPage(), limit: 15 };
    if (this.filterStatus === 'approved') params.isApproved = 'true';
    if (this.filterStatus === 'pending') params.isApproved = 'false';
    if (this.filterRating) params.rating = this.filterRating;

    this.http.get<any>(`${this.apiUrl}/admin`, { params }).subscribe({
      next: (res) => {
        this.reviews.set(res.data || res);
        this.totalPages.set(res.meta?.totalPages || 1);
        this.pendingCount.set((res.data || res).filter((r: any) => !r.isApproved).length);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  approveReview(id: number): void {
    this.http.patch(`${this.apiUrl}/${id}/approve`, {}).subscribe({
      next: () => this.loadReviews(),
      error: () => alert('Không thể duyệt đánh giá'),
    });
  }

  rejectReview(id: number): void {
    if (confirm('Ẩn đánh giá này?')) {
      this.http.patch(`${this.apiUrl}/${id}/reject`, {}).subscribe({
        next: () => this.loadReviews(),
        error: () => alert('Không thể ẩn đánh giá'),
      });
    }
  }

  deleteReview(id: number): void {
    if (confirm('Xóa vĩnh viễn đánh giá này?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => this.loadReviews(),
        error: () => alert('Không thể xóa đánh giá'),
      });
    }
  }

  openReplyModal(review: any): void {
    this.selectedReview = review;
    this.replyText = review.adminResponse || '';
    this.showReplyModal = true;
  }

  closeReplyModal(): void {
    this.showReplyModal = false;
    this.selectedReview = null;
    this.replyText = '';
  }

  submitReply(): void {
    if (!this.selectedReview || !this.replyText.trim()) return;
    this.saving = true;
    this.http.patch(`${this.apiUrl}/${this.selectedReview.id}/respond`, { adminResponse: this.replyText }).subscribe({
      next: () => {
        this.saving = false;
        this.closeReplyModal();
        this.loadReviews();
      },
      error: () => {
        this.saving = false;
        alert('Không thể gửi phản hồi');
      },
    });
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
    this.loadReviews();
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  formatDate(date: any): string {
    return new Date(date).toLocaleDateString('vi-VN');
  }
}
