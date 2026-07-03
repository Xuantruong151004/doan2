import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ProductService, ProductQuery } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { CompareService } from '../../../core/services/compare.service';
import { AuthService } from '../../../core/services/auth.service';
import { Product, Category } from '../../../core/models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <section class="products-page">
      <div class="container">
        <div class="page-header">
          <!-- Flash Sale Area -->
          <div class="promo-section">
            
            <div class="flash-sale-container">
              <div class="flash-header">
                <h2><span class="material-icons">bolt</span> FLASH SALE MỖI NGÀY</h2>
                <div class="countdown">
                  <span>05</span> Giờ <span>45</span> Phút <span>30</span> Giây
                </div>
              </div>
              
              <div class="flash-products">
                @for (product of flashSaleProducts(); track product.id) {
                  <div class="product-card">
                    <a [routerLink]="['/products', product.slug]" class="image-wrapper">
                      @if (product.salePrice) {
                        <span class="badge badge-danger">Giảm {{ getDiscountPercent(product) }}%</span>
                      }
                      <img [src]="product.imageUrl || 'https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image'" [alt]="product.name" (error)="product.imageUrl = 'https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image'">
                    </a>
                    <div class="content">
                      <a [routerLink]="['/products', product.slug]" class="name">{{ product.name }}</a>
                      <div class="price-wrapper">
                        <span class="price">{{ formatPrice(product.salePrice || product.price) }}</span>
                        @if (product.salePrice) {
                          <span class="original-price">{{ formatPrice(product.price) }}</span>
                        }
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>

        <div class="products-header">
          <h2>Tất cả sản phẩm</h2>
          <p>{{ total() }} sản phẩm được tìm thấy</p>
        </div>

        <div class="products-layout">
          <!-- Sidebar Filters -->
          <aside class="filters-sidebar">
            <div class="filter-section">
              <h3>Danh mục</h3>
              <ul class="filter-list">
                <li>
                  <label>
                    <input type="radio" name="category" [value]="null" [(ngModel)]="selectedCategory" (change)="applyFilters()">
                    <span>Tất cả</span>
                  </label>
                </li>
                @for (category of categories(); track category.id) {
                  <li>
                    <label>
                      <input type="radio" name="category" [value]="category.id" [(ngModel)]="selectedCategory" (change)="applyFilters()">
                      <span>{{ category.name }}</span>
                    </label>
                  </li>
                }
              </ul>
            </div>

            <div class="filter-section">
              <h3>Thương hiệu</h3>
              <ul class="filter-list">
                @for (brand of brands; track brand) {
                  <li>
                    <label>
                      <input type="radio" name="brand" [value]="brand" [(ngModel)]="selectedBrand" (change)="applyFilters()">
                      <span>{{ brand }}</span>
                    </label>
                  </li>
                }
              </ul>
            </div>

            <div class="filter-section">
              <h3>Khoảng giá</h3>
              <div class="price-inputs">
                <input type="number" placeholder="Từ" [(ngModel)]="minPrice" (change)="applyFilters()">
                <span>-</span>
                <input type="number" placeholder="Đến" [(ngModel)]="maxPrice" (change)="applyFilters()">
              </div>
            </div>
          </aside>

          <!-- Product Grid -->
          <div class="products-main">
            <!-- Search & Sort -->
            <!-- Search (moved to header, but keep sort) -->
            <div class="products-toolbar">
              <div class="active-filters">
                 @if (searchQuery) {
                   <span class="filter-chip">Tìm kiếm: {{ searchQuery }} <button (click)="searchQuery=''; applyFilters()">&times;</button></span>
                 }
              </div>
              <select [(ngModel)]="sortOption" (change)="applyFilters()">
                <option value="createdAt-DESC">Mới nhất</option>
                <option value="price-ASC">Giá thấp đến cao</option>
                <option value="price-DESC">Giá cao đến thấp</option>
                <option value="name-ASC">Tên A-Z</option>
              </select>
            </div>

            <!-- Products -->
            @if (loading()) {
              <div class="loading-state">
                <p>Đang tải sản phẩm...</p>
              </div>
            } @else if (products().length === 0) {
              <div class="empty-state">
                <span class="material-icons">inventory_2</span>
                <p>Không tìm thấy sản phẩm nào</p>
              </div>
            } @else {
              <!-- Compare Bar -->
              @if (compareService.count() > 0) {
                <div class="compare-bar">
                  <span class="compare-bar-text">
                    <span class="material-icons">compare_arrows</span>
                    {{ compareService.count() }} sản phẩm đang so sánh
                  </span>
                  <a routerLink="/compare" class="btn btn-primary btn-sm">Xem so sánh</a>
                  <button class="btn btn-secondary btn-sm" (click)="compareService.clearCompare()">Xóa tất cả</button>
                </div>
              }
              <div class="product-grid">
                @for (product of products(); track product.id) {
                  <div class="product-card">
                    <div class="image-wrapper" style="position:relative">
                      <a [routerLink]="['/products', product.slug]" class="image-link">
                        @if (product.salePrice) {
                          <span class="badge">Giảm {{ getDiscountPercent(product) }}%</span>
                        }
                        <img [src]="product.imageUrl || 'https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image'" [alt]="product.name" (error)="product.imageUrl = 'https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image'">
                      </a>
                      <!-- Overlay action buttons -->
                      <div class="card-overlay">
                        <button class="overlay-btn" [class.active]="wishlistService.isInWishlist(product.id)" title="Yêu thích" (click)="toggleWishlist($event, product)">
                          <span class="material-icons">{{ wishlistService.isInWishlist(product.id) ? 'favorite' : 'favorite_border' }}</span>
                        </button>
                        <button class="overlay-btn" [class.compare-active]="compareService.isInCompare(product.id)" title="So sánh" (click)="toggleCompare($event, product)">
                          <span class="material-icons">compare_arrows</span>
                        </button>
                      </div>
                    </div>
                    <div class="content">
                      <span class="brand">{{ product.brand }}</span>
                      <a [routerLink]="['/products', product.slug]" class="name">{{ product.name }}</a>
                      <div class="price-wrapper">
                        <span class="price">{{ formatPrice(product.salePrice || product.price) }}</span>
                        @if (product.salePrice) {
                          <span class="original-price">{{ formatPrice(product.price) }}</span>
                        }
                      </div>
                      <button class="btn btn-primary btn-sm mt-2" (click)="addToCart(product)">
                        <span class="material-icons">add_shopping_cart</span>
                        Thêm vào giỏ
                      </button>
                    </div>
                  </div>
                }
              </div>

              <!-- Pagination -->
              @if (totalPages() > 1) {
                <div class="pagination">
                  <button class="btn btn-secondary" [disabled]="currentPage() === 1" (click)="goToPage(currentPage() - 1)">
                    <span class="material-icons">chevron_left</span>
                  </button>
                  <span class="page-info">Trang {{ currentPage() }} / {{ totalPages() }}</span>
                  <button class="btn btn-secondary" [disabled]="currentPage() === totalPages()" (click)="goToPage(currentPage() + 1)">
                    <span class="material-icons">chevron_right</span>
                  </button>
                </div>
              }
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .products-page {
      padding: 40px 0;
    }

    .products-page {
      padding: 20px 0 60px 0;
    }

    /* Promo Section */
    .promo-section {
      margin-bottom: 40px;
    }

    .main-banner {
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      margin-bottom: 24px;
    }

    .banner-img {
      width: 100%;
      height: auto;
      display: block;
      transition: transform 0.5s;
    }
    .main-banner:hover .banner-img { transform: scale(1.02); }

    .flash-sale-container {
      background: linear-gradient(135deg, #f05123 0%, #ff7e5a 100%);
      border-radius: 16px;
      padding: 2px;
      box-shadow: 0 10px 25px rgba(240, 81, 35, 0.2);
    }

    .flash-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 24px;
      color: white;
    }

    .flash-header h2 {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 20px;
      font-weight: 800;
      margin: 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .flash-header h2 .material-icons {
      font-size: 28px;
      color: #ffd700;
    }

    .countdown {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      font-size: 14px;
    }

    .countdown span {
      background: #0f172a;
      color: white;
      padding: 6px 10px;
      border-radius: 6px;
      font-size: 16px;
    }

    .flash-products {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      padding: 16px;
      background: rgba(255,255,255,0.95);
      border-radius: 0 0 14px 14px;
    }

    .products-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid var(--border-color);
    }

    .products-header h2 {
      font-size: 24px;
      font-weight: 800;
      color: var(--text-primary);
      margin: 0;
    }

    .products-header p {
      color: var(--text-secondary);
    }

    .products-layout {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 40px;
    }

    .filters-sidebar {
      position: sticky;
      top: 90px;
      height: fit-content;
    }

    .filter-section {
      background: white;
      padding: 20px;
      border-radius: var(--border-radius);
      margin-bottom: 20px;
    }

    .filter-section h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .filter-list {
      list-style: none;
    }

    .filter-list li {
      margin-bottom: 10px;
    }

    .filter-list label {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .price-inputs {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .price-inputs input {
      width: 100%;
      padding: 8px;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
    }

    .products-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .active-filters {
      display: flex;
      gap: 10px;
    }

    .filter-chip {
      background: #fff1f2;
      color: var(--danger);
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .filter-chip button {
      background: none;
      border: none;
      color: var(--danger);
      cursor: pointer;
      font-size: 16px;
    }

    .products-toolbar select {
      padding: 12px 16px;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
      background: white;
    }

    .loading-state, .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: var(--text-secondary);
    }

    .empty-state .material-icons {
      font-size: 64px;
      margin-bottom: 16px;
      color: var(--text-light);
    }

    .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      margin-top: 40px;
    }

    .page-info {
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .products-layout {
        grid-template-columns: 1fr;
      }

      .filters-sidebar {
        position: static;
        display: none;
      }
    }

    /* Overlay buttons */
    .image-wrapper {
      position: relative;
      overflow: hidden;
      padding-top: 100%;
      background: #f8fafc;
      border-radius: 20px 20px 0 0;
    }

    .image-link {
      display: block;
      position: absolute;
      inset: 0;
    }

    .image-link img {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 85%;
      height: 85%;
      object-fit: contain;
      transition: all 0.5s ease;
    }

    .product-card:hover .image-link img {
      transform: translate(-50%, -58%) scale(1.08);
    }

    .card-overlay {
      position: absolute;
      top: 8px;
      right: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      opacity: 0;
      transform: translateX(8px);
      transition: opacity 0.2s, transform 0.2s;
    }

    .product-card:hover .card-overlay {
      opacity: 1;
      transform: translateX(0);
    }

    .overlay-btn {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: none;
      background: white;
      color: var(--text-secondary);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      transition: all 0.2s;
    }

    .overlay-btn .material-icons { font-size: 18px; }

    .overlay-btn:hover, .overlay-btn.active {
      background: #ef4444;
      color: white;
    }

    .overlay-btn.compare-active {
      background: var(--primary);
      color: white;
    }

    /* Compare bar */
    .compare-bar {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      background: linear-gradient(135deg, #dbeafe, #eff6ff);
      border: 1px solid #bfdbfe;
      border-radius: 10px;
      margin-bottom: 20px;
    }

    .compare-bar-text {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
      font-size: 14px;
      color: var(--primary);
      flex: 1;
    }

    .compare-bar-text .material-icons { font-size: 18px; }
  `]
})
export class ProductListComponent implements OnInit {
  products = signal<Product[]>([]);
  flashSaleProducts = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  loading = signal(true);
  total = signal(0);
  currentPage = signal(1);
  totalPages = signal(1);

  // Filters
  searchQuery = '';
  selectedCategory: number | null = null;
  selectedBrand = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  sortOption = 'createdAt-DESC';

  brands = ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Vivo', 'Realme'];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService,
    private route: ActivatedRoute,
    private router: Router,
    public wishlistService: WishlistService,
    public compareService: CompareService,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.loadCategories();
    this.loadFlashSaleProducts();

    // Check for query params
    this.route.queryParams.subscribe(params => {
      let changed = false;
      
      if (params['categoryId'] !== undefined) {
        this.selectedCategory = +params['categoryId'];
        changed = true;
      }
      if (params['search'] !== undefined) {
        this.searchQuery = params['search'];
        changed = true;
      }
      if (params['brand'] !== undefined) {
        this.selectedBrand = params['brand'];
        changed = true;
      }

      this.loadProducts();
    });
  }

  private loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
    });
  }

  private loadFlashSaleProducts(): void {
    // Tải 4 sản phẩm bất kỳ hoặc đang giảm giá mạnh để làm Flash Sale (không phụ thuộc bộ lọc)
    this.productService.getProducts({ page: 1, limit: 4, sortBy: 'salePrice', sortOrder: 'ASC' }).subscribe({
      next: (response) => {
        this.flashSaleProducts.set(response.data);
      }
    });
  }

  loadProducts(): void {
    this.loading.set(true);

    const [sortBy, sortOrder] = this.sortOption.split('-');

    const query: ProductQuery = {
      page: this.currentPage(),
      limit: 12,
      sortBy,
      sortOrder: sortOrder as 'ASC' | 'DESC',
    };

    if (this.searchQuery) query.search = this.searchQuery;
    if (this.selectedCategory) query.categoryId = this.selectedCategory;
    if (this.selectedBrand) query.brand = this.selectedBrand;
    if (this.minPrice) query.minPrice = this.minPrice;
    if (this.maxPrice) query.maxPrice = this.maxPrice;

    this.productService.getProducts(query).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.total.set(response.meta?.total || 0);
        this.totalPages.set(response.meta?.totalPages || 1);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  applyFilters(): void {
    this.currentPage.set(1);
    this.loadProducts();
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
    this.loadProducts();
  }

  addToCart(product: Product): void {
    if (!this.cartService.addToCart(product, 1)) {
      alert('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng');
    }
  }

  toggleWishlist(event: Event, product: Product): void {
    event.preventDefault();
    event.stopPropagation();
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.wishlistService.toggle(product.id).subscribe();
  }

  toggleCompare(event: Event, product: Product): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.compareService.isInCompare(product.id)) {
      this.compareService.removeFromCompare(product.id);
    } else {
      const added = this.compareService.addToCompare(product);
      if (!added) alert('Chỉ có thể so sánh tối đa 4 sản phẩm');
    }
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  }

  getDiscountPercent(product: Product): number {
    if (!product.salePrice) return 0;
    return Math.round((1 - product.salePrice / product.price) * 100);
  }
}
