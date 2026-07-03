import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompareService, CompareResult } from '../../core/services/compare.service';

@Component({
  selector: 'app-compare',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="compare-page">
      <div class="container">
        <div class="page-header">
          <h1>
            <span class="material-icons">compare_arrows</span>
            So sánh sản phẩm
          </h1>
          @if (compareService.count() > 0) {
            <button class="btn btn-secondary" (click)="clearAll()">
              <span class="material-icons">clear_all</span>
              Xóa tất cả
            </button>
          }
        </div>

        @if (compareService.count() < 2) {
          <div class="empty-state">
            <span class="material-icons">compare_arrows</span>
            <h2>Thêm sản phẩm để so sánh</h2>
            <p>Hãy thêm ít nhất 2 sản phẩm (tối đa 4) vào danh sách so sánh</p>
            <a routerLink="/products" class="btn btn-primary">
              <span class="material-icons">add</span>
              Thêm sản phẩm
            </a>
          </div>
        } @else {
          <!-- Nút load so sánh -->
          @if (!compareResult() && !loading()) {
            <div class="compare-prompt">
              <div class="selected-products">
                @for (product of compareService.compareList(); track product.id) {
                  <div class="selected-product-chip">
                    <img [src]="product.imageUrl || 'https://placehold.co/40x40'" [alt]="product.name">
                    <span>{{ product.name }}</span>
                    <button (click)="removeProduct(product.id)">
                      <span class="material-icons">close</span>
                    </button>
                  </div>
                }
              </div>
              <button class="btn btn-primary btn-lg" (click)="loadComparison()">
                <span class="material-icons">compare_arrows</span>
                So sánh ngay
              </button>
            </div>
          }

          @if (loading()) {
            <div class="loading-state">
              <div class="spinner"></div>
              <p>Đang tải dữ liệu so sánh...</p>
            </div>
          }

          @if (compareResult() && !loading()) {
            <div class="compare-table-wrapper">
              <!-- Header: ảnh và tên sản phẩm -->
              <div class="compare-table">
                <div class="compare-col label-col">
                  <div class="compare-header-cell spec-label-header">Thông số</div>
                  <div class="compare-cell spec-row-label">Thương hiệu</div>
                  <div class="compare-cell spec-row-label">Giá bán</div>
                  <div class="compare-cell spec-row-label">Giá gốc</div>
                  <div class="compare-cell spec-row-label">Bộ nhớ</div>
                  <div class="compare-cell spec-row-label">RAM</div>
                  <div class="compare-cell spec-row-label">Màu sắc</div>
                  <div class="compare-cell spec-row-label">Đánh giá</div>
                  @for (spec of compareResult()!.comparisonTable; track spec.specName) {
                    <div class="compare-cell spec-row-label">{{ spec.specName }}</div>
                  }
                </div>

                @for (product of compareResult()!.products; track product.id) {
                  <div class="compare-col product-col">
                    <!-- Header sản phẩm -->
                    <div class="compare-header-cell product-header">
                      <div class="product-image-wrap">
                        <img [src]="product.imageUrl || 'https://placehold.co/200x200'" [alt]="product.name">
                      </div>
                      <h3 class="product-compare-name">{{ product.name }}</h3>
                      <div class="compare-price">
                        <span class="current-price">{{ formatPrice(product.salePrice || product.price) }}</span>
                        @if (product.salePrice) {
                          <span class="original-price-small">{{ formatPrice(product.price) }}</span>
                        }
                      </div>
                      <div class="product-col-actions">
                        <a [routerLink]="['/products', product.slug]" class="btn btn-primary btn-sm">Xem sản phẩm</a>
                        <button class="btn btn-secondary btn-sm" (click)="removeProduct(product.id)">
                          <span class="material-icons">close</span>
                        </button>
                      </div>
                    </div>

                    <!-- Rows -->
                    <div class="compare-cell">{{ product.brand || '—' }}</div>
                    <div class="compare-cell price-cell">{{ formatPrice(product.salePrice || product.price) }}</div>
                    <div class="compare-cell">
                      @if (product.salePrice) {
                        <span class="line-through">{{ formatPrice(product.price) }}</span>
                      } @else { — }
                    </div>
                    <div class="compare-cell">{{ product.storage || '—' }}</div>
                    <div class="compare-cell">{{ product.ram || '—' }}</div>
                    <div class="compare-cell">{{ product.color || '—' }}</div>
                    <div class="compare-cell">
                      <span class="rating-stars">{{ getStars(product.rating) }}</span>
                      <span class="rating-count">({{ product.reviewCount }})</span>
                    </div>
                    @for (spec of compareResult()!.comparisonTable; track spec.specName) {
                      <div class="compare-cell">
                        {{ getSpecValue(spec, product.id) }}
                      </div>
                    }
                  </div>
                }
              </div>
            </div>

            <!-- Nút thêm sản phẩm -->
            @if (compareService.count() < 4) {
              <div class="add-more">
                <a routerLink="/products" class="btn btn-secondary">
                  <span class="material-icons">add</span>
                  Thêm sản phẩm khác ({{ compareService.count() }}/4)
                </a>
              </div>
            }
          }
        }
      </div>
    </section>
  `,
  styles: [`
    .compare-page {
      padding: 40px 0 60px;
    }

    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 40px;
    }

    .page-header h1 {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 32px;
      font-weight: 700;
      margin: 0;
    }

    .page-header h1 .material-icons {
      font-size: 36px;
      color: var(--primary);
    }

    .empty-state {
      text-align: center;
      padding: 80px 20px;
      background: white;
      border-radius: 16px;
    }

    .empty-state .material-icons {
      font-size: 80px;
      color: var(--text-light);
      margin-bottom: 20px;
      display: block;
    }

    .empty-state h2 { font-size: 24px; margin-bottom: 12px; }
    .empty-state p { color: var(--text-secondary); margin-bottom: 24px; }

    .compare-prompt {
      background: white;
      border-radius: 16px;
      padding: 32px;
      text-align: center;
    }

    .selected-products {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
      margin-bottom: 24px;
    }

    .selected-product-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--bg-secondary);
      border-radius: 12px;
      padding: 8px 12px;
    }

    .selected-product-chip img {
      width: 36px;
      height: 36px;
      border-radius: 6px;
      object-fit: cover;
    }

    .selected-product-chip span {
      font-size: 13px;
      font-weight: 500;
      max-width: 160px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .selected-product-chip button {
      border: none;
      background: none;
      cursor: pointer;
      color: var(--text-secondary);
      padding: 0;
      display: flex;
      align-items: center;
    }

    .selected-product-chip button .material-icons {
      font-size: 16px;
    }

    .loading-state {
      text-align: center;
      padding: 60px;
    }

    .spinner {
      width: 48px;
      height: 48px;
      border: 4px solid var(--border-color);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto 16px;
    }

    @keyframes spin { to { transform: rotate(360deg); } }

    .compare-table-wrapper {
      overflow-x: auto;
      border-radius: 16px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.08);
    }

    .compare-table {
      display: flex;
      min-width: 800px;
      background: white;
      border-radius: 16px;
      overflow: hidden;
    }

    .compare-col {
      flex: 1;
      min-width: 200px;
    }

    .label-col {
      flex: 0 0 180px;
      min-width: 180px;
      background: #f8fafc;
    }

    .compare-header-cell {
      padding: 20px;
      border-bottom: 2px solid var(--border-color);
      min-height: 280px;
      display: flex;
      flex-direction: column;
    }

    .spec-label-header {
      align-items: flex-start;
      justify-content: flex-end;
      font-weight: 700;
      font-size: 14px;
      color: var(--text-secondary);
    }

    .product-header {
      align-items: center;
      text-align: center;
      gap: 12px;
    }

    .product-image-wrap {
      width: 140px;
      height: 140px;
      margin: 0 auto;
    }

    .product-image-wrap img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .product-compare-name {
      font-size: 14px;
      font-weight: 600;
      line-height: 1.4;
      margin: 0;
    }

    .compare-price {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .current-price {
      font-size: 16px;
      font-weight: 700;
      color: var(--danger);
    }

    .original-price-small {
      font-size: 12px;
      color: var(--text-light);
      text-decoration: line-through;
    }

    .product-col-actions {
      display: flex;
      gap: 8px;
      width: 100%;
      justify-content: center;
    }

    .compare-cell {
      padding: 14px 16px;
      border-bottom: 1px solid var(--border-color);
      font-size: 14px;
      min-height: 50px;
      display: flex;
      align-items: center;
    }

    .spec-row-label {
      font-weight: 600;
      color: var(--text-secondary);
      font-size: 13px;
    }

    .price-cell {
      font-weight: 700;
      color: var(--danger);
    }

    .rating-stars { color: #f59e0b; }
    .rating-count { color: var(--text-secondary); font-size: 12px; margin-left: 4px; }

    .line-through {
      text-decoration: line-through;
      color: var(--text-light);
    }

    .add-more {
      display: flex;
      justify-content: center;
      margin-top: 24px;
    }

    @media (max-width: 768px) {
      .page-header h1 { font-size: 22px; }
    }
  `]
})
export class CompareComponent implements OnInit {
  loading = signal(false);
  compareResult = signal<CompareResult | null>(null);

  constructor(public compareService: CompareService) {}

  ngOnInit(): void {
    if (this.compareService.count() >= 2) {
      this.loadComparison();
    }
  }

  loadComparison(): void {
    const ids = this.compareService.compareList().map(p => p.id);
    if (ids.length < 2) return;

    this.loading.set(true);
    this.compareService.getComparison(ids).subscribe({
      next: (result) => {
        this.compareResult.set(result);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        alert('Không thể tải dữ liệu so sánh');
      }
    });
  }

  removeProduct(productId: number): void {
    this.compareService.removeFromCompare(productId);
    this.compareResult.set(null);
    if (this.compareService.count() >= 2) {
      this.loadComparison();
    }
  }

  clearAll(): void {
    this.compareService.clearCompare();
    this.compareResult.set(null);
  }

  getSpecValue(spec: any, productId: number): string {
    const val = spec.values.find((v: any) => v.productId === productId);
    return val ? String(val.value) : '—';
  }

  getStars(rating: number): string {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }
}
