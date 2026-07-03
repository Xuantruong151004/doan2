import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { CompareService } from '../../../core/services/compare.service';
import { AuthService } from '../../../core/services/auth.service';
import { Product } from '../../../core/models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    @if (loading()) {
      <div class="loading-page">Đang tải...</div>
    } @else if (product()) {
      <section class="product-detail-page">
        <div class="container">
          <!-- Breadcrumb -->
          <nav class="breadcrumb">
            <a routerLink="/">Trang chủ</a>
            <span>/</span>
            <a routerLink="/products">Sản phẩm</a>
            <span>/</span>
            <span>{{ product()!.name }}</span>
          </nav>

          <div class="product-detail">
            <!-- Gallery -->
            <div class="product-gallery">
              <div class="main-image">
                @if (product()!.salePrice) {
                  <span class="badge">Giảm {{ getDiscountPercent() }}%</span>
                }
                <img [src]="selectedImage() || product()!.imageUrl || getPlaceholderUrl()" 
                     [alt]="product()!.name"
                     (error)="onImageError($event)">
              </div>
              @if (product()!.gallery && product()!.gallery!.length > 0) {
                <div class="thumbnails">
                  <button class="thumb" [class.active]="!selectedImage()" (click)="selectImage(null)">
                    <img [src]="product()!.imageUrl" alt="Main">
                  </button>
                  @for (img of product()!.gallery; track img) {
                    <button class="thumb" [class.active]="selectedImage() === img" (click)="selectImage(img)">
                      <img [src]="img" alt="Gallery">
                    </button>
                  }
                </div>
              }
            </div>

            <!-- Info -->
            <div class="product-info">
              <span class="brand">{{ product()!.brand }}</span>
              <h1 class="name">{{ product()!.name }}</h1>
              
              <div class="price-section">
                <span class="current-price">{{ formatPrice(product()!.salePrice || product()!.price) }}</span>
                @if (product()!.salePrice) {
                  <span class="original-price">{{ formatPrice(product()!.price) }}</span>
                  <span class="discount-badge">-{{ getDiscountPercent() }}%</span>
                }
              </div>

              <!-- Quick Specs -->
              <div class="quick-specs">
                @if (product()!.storage) {
                  <div class="quick-spec">
                    <span class="material-icons">sd_storage</span>
                    <span>{{ product()!.storage }}</span>
                  </div>
                }
                @if (product()!.ram) {
                  <div class="quick-spec">
                    <span class="material-icons">memory</span>
                    <span>RAM {{ product()!.ram }}</span>
                  </div>
                }
                @if (product()!.color) {
                  <div class="quick-spec">
                    <span class="material-icons">palette</span>
                    <span>{{ product()!.color }}</span>
                  </div>
                }
              </div>

              <!-- Stock -->
              <div class="stock-info">
                @if (product()!.stockQuantity > 0) {
                  <span class="in-stock">
                    <span class="material-icons">check_circle</span>
                    Còn hàng ({{ product()!.stockQuantity }})
                  </span>
                } @else {
                  <span class="out-of-stock">
                    <span class="material-icons">cancel</span>
                    Hết hàng
                  </span>
                }
              </div>

              <!-- Quantity & Actions -->
              <div class="add-to-cart-section">
                <div class="quantity-selector">
                  <button (click)="decreaseQuantity()" [disabled]="quantity <= 1">-</button>
                  <input type="number" [(ngModel)]="quantity" min="1" [max]="product()!.stockQuantity">
                  <button (click)="increaseQuantity()" [disabled]="quantity >= product()!.stockQuantity">+</button>
                </div>
                <button class="btn btn-primary btn-lg" (click)="addToCart()" [disabled]="product()!.stockQuantity === 0">
                  <span class="material-icons">add_shopping_cart</span>
                  Thêm vào giỏ hàng
                </button>
              </div>

              <!-- Buy Now Button -->
              <div class="buy-now-section">
                <button class="btn btn-buy-now btn-lg" (click)="buyNow()" [disabled]="product()!.stockQuantity === 0">
                  <span class="material-icons">flash_on</span>
                  Mua ngay
                </button>
              </div>

              <!-- Wishlist & Compare -->
              <div class="action-extras">
                <button class="extra-btn" [class.wishlisted]="wishlistService.isInWishlist(product()!.id)" (click)="toggleWishlist()">
                  <span class="material-icons">{{ wishlistService.isInWishlist(product()!.id) ? 'favorite' : 'favorite_border' }}</span>
                  {{ wishlistService.isInWishlist(product()!.id) ? 'Đã thêm vào yêu thích' : 'Thêm vào yêu thích' }}
                </button>
                <button class="extra-btn" [class.compared]="compareService.isInCompare(product()!.id)" (click)="toggleCompare()">
                  <span class="material-icons">compare_arrows</span>
                  {{ compareService.isInCompare(product()!.id) ? 'Đã thêm so sánh' : 'So sánh sản phẩm' }}
                </button>
              </div>

              <!-- Features -->
              <div class="features">
                <div class="feature">
                  <span class="material-icons">verified</span>
                  <span>Chính hãng 100%</span>
                </div>
                <div class="feature">
                  <span class="material-icons">local_shipping</span>
                  <span>Giao hàng toàn quốc - Miễn phí</span>
                </div>
                <div class="feature">
                  <span class="material-icons">autorenew</span>
                  <span>Đổi trả 30 ngày</span>
                </div>
                <div class="feature">
                  <span class="material-icons">build</span>
                  <span>Bảo hành 12 tháng chính hãng</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Specs -->
          <div class="product-tabs">
            <div class="tabs">
              <button [class.active]="activeTab === 'description'" (click)="activeTab = 'description'">Mô tả sản phẩm</button>
              <button [class.active]="activeTab === 'specs'" (click)="activeTab = 'specs'">Thông số kỹ thuật</button>
              <button [class.active]="activeTab === 'reviews'" (click)="activeTab = 'reviews'">Đánh giá</button>
            </div>

            <div class="tab-content">
              @if (activeTab === 'description') {
                <div class="description">
                  <h3>{{ product()!.name }}</h3>
                  <p>{{ product()!.description || getAutoDescription() }}</p>
                  
                  <h4>Điểm nổi bật</h4>
                  <ul class="highlights">
                    @for (highlight of getHighlights(); track highlight) {
                      <li>{{ highlight }}</li>
                    }
                  </ul>

                  <h4>Trong hộp có gì?</h4>
                  <ul class="box-contents">
                    <li>1x {{ product()!.name }}</li>
                    <li>1x Cáp sạc</li>
                    <li>1x Sách hướng dẫn sử dụng</li>
                    <li>1x Kim chọc SIM</li>
                  </ul>
                </div>
              }

              @if (activeTab === 'specs') {
                <div class="specs-table">
                  @for (item of getFullSpecs(); track item.key) {
                    <div class="spec-row">
                      <span class="spec-label">{{ item.key }}</span>
                      <span class="spec-value">{{ item.value }}</span>
                    </div>
                  }
                </div>
              }

              @if (activeTab === 'reviews') {
                <div class="reviews">
                  @if (product()!.reviews && product()!.reviews!.length > 0) {
                    @for (review of product()!.reviews; track review.id) {
                      <div class="review-item">
                        <div class="review-header">
                          <span class="reviewer">{{ review.user?.fullName || 'Khách hàng' }}</span>
                          <span class="rating">{{ '⭐'.repeat(review.rating) }}</span>
                        </div>
                        <p class="review-content">{{ review.comment }}</p>
                      </div>
                    }
                  } @else {
                    <p class="no-reviews">Chưa có đánh giá nào cho sản phẩm này.</p>
                  }
                </div>
              }
            </div>
          </div>
        </div>
      </section>
    }
  `,
  styles: [`
    .loading-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }

    .product-detail-page {
      padding: 40px 0;
    }

    .breadcrumb {
      display: flex;
      gap: 8px;
      margin-bottom: 30px;
      font-size: 14px;
      color: var(--text-secondary);
    }

    .breadcrumb a {
      color: var(--text-secondary);
    }

    .breadcrumb a:hover {
      color: var(--primary);
    }

    .product-detail {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      margin-bottom: 60px;
    }

    .main-image {
      position: relative;
      background: white;
      border-radius: var(--border-radius);
      padding: 20px;
      min-height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .main-image img {
      width: 100%;
      max-width: 100%;
      height: auto;
      max-height: 500px;
      object-fit: contain;
    }

    .main-image .badge {
      position: absolute;
      top: 20px;
      left: 20px;
      z-index: 10;
      background: var(--danger);
      color: white;
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 600;
    }

    .thumbnails {
      display: flex;
      gap: 12px;
      margin-top: 16px;
    }

    .thumb {
      width: 80px;
      height: 80px;
      border: 2px solid var(--border-color);
      border-radius: var(--border-radius-sm);
      padding: 4px;
      cursor: pointer;
      background: white;
    }

    .thumb.active {
      border-color: var(--primary);
    }

    .thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .product-info .brand {
      font-size: 14px;
      color: var(--text-light);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .product-info .name {
      font-size: 28px;
      font-weight: 700;
      margin: 12px 0 20px;
    }

    .price-section {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
    }

    .current-price {
      font-size: 32px;
      font-weight: 700;
      color: var(--danger);
    }

    .original-price {
      font-size: 20px;
      color: var(--text-light);
      text-decoration: line-through;
    }

    .discount-badge {
      background: var(--danger);
      color: white;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 600;
    }

    .quick-specs {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 20px;
      padding: 16px;
      background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
      border-radius: var(--border-radius);
    }

    .quick-spec {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: white;
      border-radius: 20px;
      font-weight: 500;
      font-size: 14px;
    }

    .quick-spec .material-icons {
      font-size: 18px;
      color: var(--primary);
    }

    .stock-info {
      margin-bottom: 24px;
    }

    .in-stock {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--success);
    }

    .out-of-stock {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--danger);
    }

    .add-to-cart-section {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
    }

    .buy-now-section {
      margin-bottom: 24px;
    }

    .btn-buy-now {
      width: 100%;
      background: linear-gradient(135deg, #f97316, #ea580c);
      color: white;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 18px;
      font-weight: 600;
      padding: 16px 32px;
    }

    .btn-buy-now:hover {
      background: linear-gradient(135deg, #ea580c, #dc2626);
    }

    .btn-buy-now:disabled {
      background: #ddd;
      cursor: not-allowed;
    }

    .quantity-selector {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
    }

    .quantity-selector button {
      width: 44px;
      height: 44px;
      border: none;
      background: none;
      font-size: 20px;
      cursor: pointer;
    }

    .quantity-selector button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .quantity-selector input {
      width: 60px;
      text-align: center;
      border: none;
      font-size: 16px;
      font-weight: 600;
    }

    .features {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 20px;
      background: var(--bg-secondary);
      border-radius: var(--border-radius);
    }

    .feature {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text-secondary);
    }

    .feature .material-icons {
      color: var(--primary);
    }

    .product-tabs {
      background: white;
      border-radius: var(--border-radius);
      padding: 30px;
    }

    .tabs {
      display: flex;
      gap: 8px;
      border-bottom: 1px solid var(--border-color);
      margin-bottom: 24px;
    }

    .tabs button {
      padding: 12px 24px;
      border: none;
      background: none;
      font-size: 15px;
      font-weight: 500;
      color: var(--text-secondary);
      cursor: pointer;
      position: relative;
    }

    .tabs button.active {
      color: var(--primary);
    }

    .tabs button.active::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--primary);
    }

    .description {
      line-height: 1.8;
    }

    .description h3 {
      font-size: 22px;
      margin-bottom: 16px;
      color: var(--primary);
    }

    .description h4 {
      font-size: 18px;
      margin: 24px 0 12px;
      color: var(--text-primary);
    }

    .description p {
      margin-bottom: 16px;
      color: var(--text-secondary);
    }

    .highlights, .box-contents {
      list-style: none;
      padding: 0;
    }

    .highlights li, .box-contents li {
      position: relative;
      padding-left: 28px;
      margin-bottom: 10px;
      color: var(--text-secondary);
    }

    .highlights li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: var(--success);
      font-weight: bold;
    }

    .box-contents li::before {
      content: '📦';
      position: absolute;
      left: 0;
    }

    .specs-table {
      display: grid;
      gap: 1px;
      background: var(--border-color);
      border-radius: var(--border-radius);
      overflow: hidden;
    }

    .spec-row {
      display: grid;
      grid-template-columns: 200px 1fr;
      background: white;
    }

    .spec-row:nth-child(odd) {
      background: #fafafa;
    }

    .spec-label, .spec-value {
      padding: 14px 16px;
    }

    .spec-label {
      background: rgba(37, 99, 235, 0.05);
      font-weight: 600;
      color: var(--text-primary);
    }

    .spec-value {
      color: var(--text-secondary);
    }

    .review-item {
      padding: 16px 0;
      border-bottom: 1px solid var(--border-color);
    }

    .review-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
    }

    .reviewer {
      font-weight: 600;
    }

    .no-reviews {
      color: var(--text-secondary);
      text-align: center;
      padding: 40px;
    }

    @media (max-width: 768px) {
      .product-detail {
        grid-template-columns: 1fr;
        gap: 30px;
      }
      
      .quick-specs {
        flex-direction: column;
      }
    }

    /* Wishlist & Compare extras */
    .action-extras {
      display: flex;
      gap: 12px;
      margin-top: 16px;
      flex-wrap: wrap;
    }

    .extra-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 10px;
      border: 1.5px solid var(--border-color);
      background: white;
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      flex: 1;
      justify-content: center;
    }

    .extra-btn .material-icons { font-size: 20px; }

    .extra-btn:hover {
      border-color: var(--primary);
      color: var(--primary);
      background: #eff6ff;
    }

    .extra-btn.wishlisted {
      border-color: #ef4444;
      color: #ef4444;
      background: #fff1f2;
    }

    .extra-btn.compared {
      border-color: var(--primary);
      color: var(--primary);
      background: #eff6ff;
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product = signal<Product | null>(null);
  loading = signal(true);
  selectedImage = signal<string | null>(null);
  quantity = 1;
  activeTab = 'description';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    public wishlistService: WishlistService,
    public compareService: CompareService,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.loadProduct(slug);
    });
  }

  private loadProduct(slug: string): void {
    this.loading.set(true);
    this.productService.getProductBySlug(slug).subscribe({
      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  selectImage(image: string | null): void {
    this.selectedImage.set(image);
  }

  increaseQuantity(): void {
    if (this.quantity < (this.product()?.stockQuantity || 1)) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    const p = this.product();
    if (p) {
      if (!this.cartService.addToCart(p, this.quantity)) {
        alert('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng');
      }
    }
  }

  buyNow(): void {
    const p = this.product();
    if (p) {
      if (!this.cartService.setBuyNowItem(p, this.quantity)) {
        alert('Vui lòng đăng nhập để mua hàng');
        return;
      }
      // Navigate directly to checkout with this single product
      this.router.navigate(['/checkout']);
    }
  }

  toggleWishlist(): void {
    const p = this.product();
    if (!p) return;
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.wishlistService.toggle(p.id).subscribe();
  }

  toggleCompare(): void {
    const p = this.product();
    if (!p) return;
    if (this.compareService.isInCompare(p.id)) {
      this.compareService.removeFromCompare(p.id);
    } else {
      const added = this.compareService.addToCompare(p);
      if (!added) {
        alert('Chỉ có thể so sánh tối đa 4 sản phẩm. Vui lòng xóa bớt sản phẩm trong danh sách so sánh.');
      } else {
        // Gợi ý đến trang so sánh
        const go = confirm('Đã thêm vào danh sách so sánh! Bạn có muốn xem so sánh ngay không?');
        if (go) this.router.navigate(['/compare']);
      }
    }
  }


  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  }

  getDiscountPercent(): number {
    const p = this.product();
    if (!p || !p.salePrice) return 0;
    return Math.round((1 - p.salePrice / p.price) * 100);
  }

  getPlaceholderUrl(): string {
    const p = this.product();
    const name = p?.name || 'Product';
    return `https://via.placeholder.com/500x500/f0f0f0/666666?text=${encodeURIComponent(name)}`;
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    const p = this.product();
    const name = p?.name || 'Product';
    img.src = `https://via.placeholder.com/500x500/f0f0f0/666666?text=${encodeURIComponent(name)}`;
  }

  getAutoDescription(): string {
    const p = this.product();
    if (!p) return '';

    const brand = p.brand || 'Điện thoại';
    const storage = p.storage || '';
    const ram = p.ram || '';
    const color = p.color || '';

    return `${p.name} là sản phẩm chính hãng từ ${brand}, mang đến trải nghiệm sử dụng tuyệt vời với thiết kế hiện đại và công nghệ tiên tiến. Sản phẩm được trang bị ${storage ? 'bộ nhớ trong ' + storage : ''} ${ram ? 'và RAM ' + ram : ''}, đáp ứng tốt mọi nhu cầu sử dụng hàng ngày từ giải trí, công việc đến chơi game. ${color ? 'Phiên bản màu ' + color + ' sang trọng và thời trang.' : ''} Bảo hành chính hãng 12 tháng tại hệ thống PhoneShop toàn quốc.`;
  }

  getHighlights(): string[] {
    const p = this.product();
    if (!p) return [];

    const highlights: string[] = [];

    if (p.storage) {
      highlights.push(`Bộ nhớ trong lớn ${p.storage} - Lưu trữ thoải mái`);
    }
    if (p.ram) {
      highlights.push(`RAM ${p.ram} - Đa nhiệm mượt mà`);
    }
    if (p.brand === 'Apple') {
      highlights.push('Chip xử lý mạnh mẽ từ Apple');
      highlights.push('Hệ điều hành iOS mượt mà, bảo mật cao');
    } else if (p.brand === 'Samsung') {
      highlights.push('Màn hình Dynamic AMOLED sắc nét');
      highlights.push('Camera chất lượng cao');
    } else {
      highlights.push('Hiệu năng mạnh mẽ, đáp ứng mọi tác vụ');
      highlights.push('Camera đa dụng, chụp ảnh sắc nét');
    }
    highlights.push('Bảo hành chính hãng 12 tháng');
    highlights.push('Hỗ trợ trả góp 0% lãi suất');

    return highlights;
  }

  getFullSpecs(): { key: string; value: string }[] {
    const p = this.product();
    if (!p) return [];

    const specs: { key: string; value: string }[] = [];

    // Basic specs from product data
    specs.push({ key: 'Thương hiệu', value: p.brand || 'Đang cập nhật' });
    specs.push({ key: 'Model', value: p.model || p.name });

    if (p.storage) {
      specs.push({ key: 'Bộ nhớ trong', value: p.storage });
    }
    if (p.ram) {
      specs.push({ key: 'RAM', value: p.ram });
    }
    if (p.color) {
      specs.push({ key: 'Màu sắc', value: p.color });
    }

    // Add generated specs based on brand
    if (p.brand === 'Apple') {
      specs.push({ key: 'Hệ điều hành', value: 'iOS' });
      specs.push({ key: 'Chip xử lý', value: 'Apple Bionic' });
    } else if (p.brand === 'Samsung') {
      specs.push({ key: 'Hệ điều hành', value: 'Android (One UI)' });
      specs.push({ key: 'Chip xử lý', value: 'Exynos / Snapdragon' });
    } else {
      specs.push({ key: 'Hệ điều hành', value: 'Android' });
      specs.push({ key: 'Chip xử lý', value: 'Đang cập nhật' });
    }

    specs.push({ key: 'Màn hình', value: 'Đang cập nhật' });
    specs.push({ key: 'Camera sau', value: 'Đang cập nhật' });
    specs.push({ key: 'Camera trước', value: 'Đang cập nhật' });
    specs.push({ key: 'Pin', value: 'Đang cập nhật' });
    specs.push({ key: 'Kết nối', value: '5G, WiFi 6, Bluetooth 5.0' });
    specs.push({ key: 'Bảo hành', value: '12 tháng chính hãng' });

    // Merge with existing specifications if any
    if (p.specifications) {
      const existingSpecs = Object.entries(p.specifications).map(([key, value]) => ({ key, value: String(value) }));
      // Replace generated specs with actual data
      existingSpecs.forEach(spec => {
        const index = specs.findIndex(s => s.key.toLowerCase() === spec.key.toLowerCase());
        if (index >= 0) {
          specs[index] = spec;
        } else {
          specs.push(spec);
        }
      });
    }

    return specs;
  }
}
