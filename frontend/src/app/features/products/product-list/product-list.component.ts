import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ProductService, ProductQuery } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';
import { CartService } from '../../../core/services/cart.service';
import { Product, Category } from '../../../core/models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <section class="products-page">
      <div class="container">
        <div class="page-header">
          <h1>Sản phẩm</h1>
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
            <div class="products-toolbar">
              <div class="search-box">
                <span class="material-icons">search</span>
                <input type="text" placeholder="Tìm kiếm sản phẩm..." [(ngModel)]="searchQuery" (keyup.enter)="applyFilters()">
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
              <div class="product-grid">
                @for (product of products(); track product.id) {
                  <div class="product-card">
                    <a [routerLink]="['/products', product.slug]" class="image-wrapper">
                      @if (product.salePrice) {
                        <span class="badge">Giảm {{ getDiscountPercent(product) }}%</span>
                      }
                      <img [src]="product.imageUrl || 'https://via.placeholder.com/300x300?text=' + product.name" [alt]="product.name">
                    </a>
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

    .page-header {
      margin-bottom: 30px;
    }

    .page-header h1 {
      font-size: 32px;
      font-weight: 700;
      margin-bottom: 8px;
    }

    .page-header p {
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
      gap: 16px;
    }

    .search-box {
      flex: 1;
      max-width: 400px;
      display: flex;
      align-items: center;
      background: white;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
      padding: 0 12px;
    }

    .search-box input {
      flex: 1;
      padding: 12px;
      border: none;
      background: none;
      outline: none;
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
  `]
})
export class ProductListComponent implements OnInit {
  products = signal<Product[]>([]);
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
  ) { }

  ngOnInit(): void {
    this.loadCategories();

    // Check for query params
    this.route.queryParams.subscribe(params => {
      if (params['categoryId']) {
        this.selectedCategory = +params['categoryId'];
      }
      this.loadProducts();
    });
  }

  private loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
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
