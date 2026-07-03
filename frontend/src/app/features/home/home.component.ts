import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { CartService } from '../../core/services/cart.service';
import { Product, Category } from '../../core/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="highlight">Điện thoại</span> chính hãng
            <br>Giá tốt nhất
          </h1>
          <p class="hero-subtitle">
            Khám phá bộ sưu tập điện thoại mới nhất với ưu đãi lên đến 30%
          </p>
          <div class="hero-actions">
            <a routerLink="/products" class="btn btn-primary btn-lg">
              Xem sản phẩm
              <span class="material-icons">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
      <div class="hero-decoration"></div>
    </section>

    <!-- Categories -->
    <section class="section categories-section">
      <div class="container">
        <h2 class="section-title">Danh mục sản phẩm</h2>
        <div class="categories-grid">
          @for (category of categories(); track category.id) {
            <a [routerLink]="['/products']" [queryParams]="{categoryId: category.id}" class="category-card">
              <div class="category-icon">📱</div>
              <h3>{{ category.name }}</h3>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section products-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Sản phẩm nổi bật</h2>
          <a routerLink="/products" class="view-all">
            Xem tất cả
            <span class="material-icons">arrow_forward</span>
          </a>
        </div>
        <div class="product-grid">
          @for (product of featuredProducts(); track product.id) {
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
      </div>
    </section>

    <!-- Features -->
    <section class="section features-section">
      <div class="container">
        <div class="features-grid">
          <div class="feature-card">
            <span class="feature-icon">🚚</span>
            <h3>Miễn phí vận chuyển</h3>
            <p>Cho đơn hàng trên 500k</p>
          </div>
          <div class="feature-card">
            <span class="feature-icon">🔄</span>
            <h3>Đổi trả dễ dàng</h3>
            <p>Trong vòng 30 ngày</p>
          </div>
          <div class="feature-card">
            <span class="feature-icon">🛡️</span>
            <h3>Bảo hành chính hãng</h3>
            <p>12 tháng bảo hành</p>
          </div>
          <div class="feature-card">
            <span class="feature-icon">💬</span>
            <h3>Hỗ trợ 24/7</h3>
            <p>Hotline: 1900 1234</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      position: relative;
      background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
      color: white;
      padding: 100px 0;
      overflow: hidden;
    }

    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 600px;
    }

    .hero-title {
      font-size: 48px;
      font-weight: 700;
      line-height: 1.2;
      margin-bottom: 20px;
    }

    .highlight {
      background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-subtitle {
      font-size: 18px;
      opacity: 0.9;
      margin-bottom: 30px;
    }

    .hero-decoration {
      position: absolute;
      top: -50%;
      right: -10%;
      width: 600px;
      height: 600px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
    }

    .section-title {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 30px;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    .section-header .section-title {
      margin-bottom: 0;
    }

    .view-all {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--primary);
      font-weight: 600;
    }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 20px;
    }

    .category-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 30px 20px;
      background: white;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow);
      text-decoration: none;
      color: var(--text-primary);
      transition: var(--transition);
    }

    .category-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .category-icon {
      font-size: 40px;
      margin-bottom: 12px;
    }

    .category-card h3 {
      font-size: 14px;
      font-weight: 600;
    }

    .features-section {
      background: white;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }

    .feature-card {
      text-align: center;
      padding: 30px;
    }

    .feature-icon {
      font-size: 40px;
      margin-bottom: 16px;
      display: block;
    }

    .feature-card h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .feature-card p {
      color: var(--text-secondary);
      font-size: 14px;
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 32px;
      }

      .features-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
/**
 * HOME COMPONENT - Trang chủ
 * Chức năng: Hiển thị banner, danh mục, SP nổi bật, các feature của shop
 */
export class HomeComponent implements OnInit {
  featuredProducts = signal<Product[]>([]);  // SP nổi bật
  categories = signal<Category[]>([]);       // Danh mục

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService,
  ) { }

  ngOnInit(): void {
    this.loadFeaturedProducts();
    this.loadCategories();
  }

  private loadFeaturedProducts(): void {     // Load 8 SP nổi bật
    this.productService.getFeaturedProducts(8).subscribe({
      next: (products) => this.featuredProducts.set(products),
      error: (err) => console.error('Failed to load products', err),
    });
  }

  private loadCategories(): void {           // Load danh mục
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err) => console.error('Failed to load categories', err),
    });
  }

  addToCart(product: Product): void {        // Thêm SP vào giỏ
    if (!this.cartService.addToCart(product, 1)) {
      alert('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng');
    }
  }

  formatPrice(price: number): string {       // Format giá VND
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }

  getDiscountPercent(product: Product): number {  // Tính % giảm giá
    if (!product.salePrice) return 0;
    return Math.round((1 - product.salePrice / product.price) * 100);
  }
}
