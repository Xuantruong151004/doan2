import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="product-management">
      <!-- Toolbar -->
      <div class="toolbar">
        <div class="search-box">
          <span class="material-icons">search</span>
          <input type="text" placeholder="Tìm kiếm sản phẩm..." [(ngModel)]="searchQuery" (keyup.enter)="loadProducts()">
        </div>
        <button class="btn btn-primary" (click)="openAddModal()">
          <span class="material-icons">add</span>
          Thêm sản phẩm
        </button>
      </div>

      <!-- Products Table -->
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Hình ảnh</th>
              <th>Tên sản phẩm</th>
              <th>Thương hiệu</th>
              <th>Giá</th>
              <th>Tồn kho</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            @if (loading()) {
              <tr>
                <td colspan="8" class="loading-cell">Đang tải...</td>
              </tr>
            } @else if (products().length === 0) {
              <tr>
                <td colspan="8" class="empty-cell">Không có sản phẩm nào</td>
              </tr>
            } @else {
              @for (product of products(); track product.id) {
                <tr>
                  <td>{{ product.id }}</td>
                  <td>
                    <img [src]="product.imageUrl || 'https://via.placeholder.com/50'" class="product-thumb">
                  </td>
                  <td>
                    <div class="product-name">{{ product.name }}</div>
                    <div class="product-sku">SKU: {{ product.sku || 'N/A' }}</div>
                  </td>
                  <td>{{ product.brand }}</td>
                  <td>
                    <div class="price">{{ formatPrice(product.salePrice || product.price) }}</div>
                    @if (product.salePrice) {
                      <div class="original-price">{{ formatPrice(product.price) }}</div>
                    }
                  </td>
                  <td>
                    <span class="stock" [class.low-stock]="product.stockQuantity < product.lowStockThreshold">
                      {{ product.stockQuantity }}
                    </span>
                  </td>
                  <td>
                    <span class="status" [class.active]="product.isActive" [class.inactive]="!product.isActive">
                      {{ product.isActive ? 'Đang bán' : 'Ngừng bán' }}
                    </span>
                  </td>
                  <td>
                    <div class="actions">
                      <button class="action-btn edit" title="Sửa" (click)="openEditModal(product)">
                        <span class="material-icons">edit</span>
                      </button>
                      <button class="action-btn delete" title="Xóa" (click)="deleteProduct(product.id)">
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

      <!-- Add/Edit Product Modal -->
      @if (showModal) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>{{ isEditMode ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới' }}</h2>
              <button class="close-btn" (click)="closeModal()">
                <span class="material-icons">close</span>
              </button>
            </div>
            <div class="modal-body">
              <div class="form-group">
                <label class="form-label">Tên sản phẩm *</label>
                <input type="text" class="form-control" [(ngModel)]="editProduct.name">
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Thương hiệu</label>
                  <input type="text" class="form-control" [(ngModel)]="editProduct.brand">
                </div>
                <div class="form-group">
                  <label class="form-label">SKU</label>
                  <input type="text" class="form-control" [(ngModel)]="editProduct.sku">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Giá *</label>
                  <input type="number" class="form-control" [(ngModel)]="editProduct.price">
                </div>
                <div class="form-group">
                  <label class="form-label">Giá khuyến mãi</label>
                  <input type="number" class="form-control" [(ngModel)]="editProduct.salePrice">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Số lượng tồn kho</label>
                  <input type="number" class="form-control" [(ngModel)]="editProduct.stockQuantity">
                </div>
                <div class="form-group">
                  <label class="form-label">Màu sắc</label>
                  <input type="text" class="form-control" [(ngModel)]="editProduct.color">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Bộ nhớ</label>
                  <input type="text" class="form-control" [(ngModel)]="editProduct.storage" placeholder="128GB">
                </div>
                <div class="form-group">
                  <label class="form-label">RAM</label>
                  <input type="text" class="form-control" [(ngModel)]="editProduct.ram" placeholder="8GB">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Link hình ảnh</label>
                <input type="url" class="form-control" [(ngModel)]="editProduct.imageUrl" placeholder="https://...">
                @if (editProduct.imageUrl) {
                  <div class="image-preview">
                    <img [src]="editProduct.imageUrl" alt="Preview">
                  </div>
                }
              </div>
              <div class="form-group">
                <label class="form-label">Mô tả</label>
                <textarea class="form-control" [(ngModel)]="editProduct.description" rows="3"></textarea>
              </div>
              <div class="form-group">
                <label class="checkbox-label">
                  <input type="checkbox" [(ngModel)]="editProduct.isActive">
                  Đang bán
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" [(ngModel)]="editProduct.isFeatured">
                  Sản phẩm nổi bật
                </label>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" (click)="closeModal()">Hủy</button>
              <button class="btn btn-primary" (click)="saveProduct()" [disabled]="saving">
                {{ saving ? 'Đang lưu...' : (isEditMode ? 'Cập nhật' : 'Thêm sản phẩm') }}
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

    .data-table tbody tr:hover {
      background: #f8fafc;
    }

    .product-thumb {
      width: 50px;
      height: 50px;
      object-fit: cover;
      border-radius: 8px;
    }

    .product-name {
      font-weight: 500;
    }

    .product-sku {
      font-size: 12px;
      color: var(--text-light);
    }

    .price {
      font-weight: 600;
      color: var(--danger);
    }

    .original-price {
      font-size: 12px;
      color: var(--text-light);
      text-decoration: line-through;
    }

    .stock {
      font-weight: 500;
    }

    .low-stock {
      color: var(--warning);
    }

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
    }

    .action-btn .material-icons {
      font-size: 18px;
    }

    .action-btn.edit {
      background: rgba(37, 99, 235, 0.1);
      color: var(--primary);
    }

    .action-btn.delete {
      background: rgba(239, 68, 68, 0.1);
      color: var(--danger);
    }

    .loading-cell, .empty-cell {
      text-align: center;
      padding: 40px !important;
      color: var(--text-secondary);
    }

    .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      margin-top: 24px;
    }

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
    }

    .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-secondary);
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

    .image-preview {
      margin-top: 12px;
      text-align: center;
    }

    .image-preview img {
      max-width: 120px;
      max-height: 120px;
      border-radius: 8px;
      border: 1px solid var(--border-color);
    }

    .checkbox-label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-right: 20px;
      cursor: pointer;
    }

    .checkbox-label input {
      width: 18px;
      height: 18px;
    }
  `]
})
/**
 * PRODUCT MANAGEMENT COMPONENT - Quản lý sản phẩm (Admin)
 * Chức năng: Hiển thị danh sách SP, thêm/sửa/xóa sản phẩm
 */
export class ProductManagementComponent implements OnInit {
  products = signal<Product[]>([]);
  loading = signal(true);
  currentPage = signal(1);
  totalPages = signal(1);
  searchQuery = '';
  showModal = false;
  isEditMode = false;
  saving = false;
  editingProductId: number | null = null;

  editProduct: Partial<Product> = this.getEmptyProduct();

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  getEmptyProduct(): Partial<Product> {                 // Khởi tạo object SP rỗng
    return {
      name: '', brand: '', sku: '', price: 0, salePrice: undefined,
      stockQuantity: 0, description: '', imageUrl: '', color: '',
      storage: '', ram: '', isActive: true, isFeatured: false,
    };
  }

  loadProducts(): void {                                // Load danh sách SP (có phân trang, search)
    this.loading.set(true);
    this.productService.getProducts({
      page: this.currentPage(),
      limit: 10,
      search: this.searchQuery || undefined,
    }).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.totalPages.set(response.meta?.totalPages || 1);
        this.loading.set(false);
      },
      error: () => { this.loading.set(false); },
    });
  }

  goToPage(page: number): void {                        // Chuyển trang
    this.currentPage.set(page);
    this.loadProducts();
  }

  openAddModal(): void {                                // Mở modal thêm mới
    this.isEditMode = false;
    this.editingProductId = null;
    this.editProduct = this.getEmptyProduct();
    this.showModal = true;
  }

  openEditModal(product: Product): void {               // Mở modal chỉnh sửa
    this.isEditMode = true;
    this.editingProductId = product.id;
    this.editProduct = { ...product };                  // Copy data vào form
    this.showModal = true;
  }

  closeModal(): void {                                  // Đóng modal
    this.showModal = false;
    this.editProduct = this.getEmptyProduct();
  }

  saveProduct(): void {                                 // Lưu sản phẩm (Thêm mới/Cập nhật)
    if (!this.editProduct.name || !this.editProduct.price) {
      alert('Vui lòng nhập tên và giá sản phẩm');
      return;
    }

    this.saving = true;

    if (this.isEditMode && this.editingProductId) {
      // Update existing product
      this.productService.updateProduct(this.editingProductId, this.editProduct).subscribe({
        next: () => {
          this.saving = false;
          this.closeModal();
          this.loadProducts();
          alert('Cập nhật sản phẩm thành công!');
        },
        error: (err) => {
          this.saving = false;
          alert('Đã có lỗi xảy ra khi cập nhật sản phẩm');
        },
      });
    } else {
      // Create new product
      this.productService.createProduct(this.editProduct).subscribe({
        next: () => {
          this.saving = false;
          this.closeModal();
          this.loadProducts();
          alert('Thêm sản phẩm thành công!');
        },
        error: (err) => {
          this.saving = false;
          alert('Đã có lỗi xảy ra khi thêm sản phẩm');
        },
      });
    }
  }

  deleteProduct(id: number): void {                     // Xóa sản phẩm
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => this.loadProducts(),
        error: () => alert('Không thể xóa sản phẩm'),
      });
    }
  }

  formatPrice(price: number): string {                  // Format giá VND
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }
}
