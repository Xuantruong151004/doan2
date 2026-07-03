import { Component, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../core/services/wishlist.service';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="wishlist-page">
      <div class="container">
        <div class="page-header">
          <h1>
            <span class="material-icons">favorite</span>
            Danh sách yêu thích
          </h1>
          <span class="count-badge">{{ wishlistService.count() }} sản phẩm</span>
        </div>

        @if (!authService.isLoggedIn()) {
          <div class="login-prompt">
            <span class="material-icons">lock</span>
            <p>Vui lòng đăng nhập để xem danh sách yêu thích của bạn</p>
            <a routerLink="/login" class="btn btn-primary">Đăng nhập ngay</a>
          </div>
        } @else if (wishlistService.count() === 0) {
          <div class="empty-state">
            <span class="material-icons">favorite_border</span>
            <h2>Danh sách yêu thích trống</h2>
            <p>Thêm sản phẩm yêu thích để theo dõi và mua sau</p>
            <a routerLink="/products" class="btn btn-primary">Khám phá sản phẩm</a>
          </div>
        } @else {
          <div class="wishlist-grid">
            @for (item of wishlistService.items(); track item.id) {
              <div class="product-card">
                <div class="card-image">
                  <a [routerLink]="['/products', item.product.slug]">
                    <img [src]="item.product.imageUrl || 'https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image'"
                         [alt]="item.product.name"
                         (error)="onImgError($event)">
                  </a>
                  @if (item.product.salePrice) {
                    <span class="badge">Giảm {{ getDiscount(item.product) }}%</span>
                  }
                  <button class="remove-btn" (click)="removeFromWishlist(item.product.id)" title="Xóa khỏi yêu thích">
                    <span class="material-icons">close</span>
                  </button>
                </div>
                <div class="card-body">
                  <span class="brand">{{ item.product.brand }}</span>
                  <a [routerLink]="['/products', item.product.slug]" class="product-name">{{ item.product.name }}</a>
                  <div class="specs-row">
                    @if (item.product.storage) { <span class="spec">{{ item.product.storage }}</span> }
                    @if (item.product.ram) { <span class="spec">{{ item.product.ram }} RAM</span> }
                    @if (item.product.color) { <span class="spec">{{ item.product.color }}</span> }
                  </div>
                  <div class="price-row">
                    <span class="price">{{ formatPrice(item.product.salePrice || item.product.price) }}</span>
                    @if (item.product.salePrice) {
                      <span class="original-price">{{ formatPrice(item.product.price) }}</span>
                    }
                  </div>
                  <div class="card-actions">
                    <button class="btn btn-primary btn-sm" (click)="addToCart(item.product)"
                            [disabled]="item.product.stockQuantity === 0">
                      <span class="material-icons">add_shopping_cart</span>
                      {{ item.product.stockQuantity === 0 ? 'Hết hàng' : 'Thêm vào giỏ' }}
                    </button>
                    <a [routerLink]="['/products', item.product.slug]" class="btn btn-secondary btn-sm">
                      <span class="material-icons">visibility</span>
                      Xem
                    </a>
                  </div>
                </div>
              </div>
            }
          </div>

          <div class="wishlist-footer">
            <a routerLink="/products" class="btn btn-secondary">
              <span class="material-icons">arrow_back</span>
              Tiếp tục mua sắm
            </a>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .wishlist-page {
      padding: 40px 0 60px;
    }

    .page-header {
      display: flex;
      align-items: center;
      gap: 16px;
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
      color: #ef4444;
    }

    .count-badge {
      background: #fff1f2;
      color: #ef4444;
      padding: 6px 16px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 14px;
    }

    .login-prompt, .empty-state {
      text-align: center;
      padding: 80px 20px;
      background: white;
      border-radius: 16px;
    }

    .login-prompt .material-icons,
    .empty-state .material-icons {
      font-size: 80px;
      color: var(--text-light);
      margin-bottom: 20px;
    }

    .login-prompt p, .empty-state p {
      color: var(--text-secondary);
      margin-bottom: 24px;
      font-size: 16px;
    }

    .empty-state h2 {
      font-size: 24px;
      margin-bottom: 12px;
    }

    .wishlist-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 24px;
    }

    .product-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.12);
    }

    .card-image {
      position: relative;
      height: 220px;
      background: #f8fafc;
      overflow: hidden;
      border-radius: 16px 16px 0 0;
    }

    /* Thẻ <a> bên trong card-image phải fill toàn bộ khung */
    .card-image a {
      display: block;
      width: 100%;
      height: 100%;
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 16px;
      transition: transform 0.3s;
    }

    .product-card:hover .card-image img {
      transform: scale(1.05);
    }

    .badge {
      position: absolute;
      top: 12px;
      left: 12px;
      background: #ef4444;
      color: white;
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
    }

    .remove-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      background: rgba(255,255,255,0.9);
      backdrop-filter: blur(4px);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-secondary);
      transition: all 0.2s;
      box-shadow: 0 2px 6px rgba(0,0,0,0.15);
    }

    .remove-btn:hover {
      background: #ef4444;
      color: white;
    }

    .remove-btn .material-icons {
      font-size: 16px;
    }

    .card-body {
      padding: 16px;
    }

    .brand {
      font-size: 12px;
      color: var(--text-light);
      text-transform: uppercase;
      letter-spacing: 1px;
      display: block;
      margin-bottom: 4px;
    }

    .product-name {
      font-size: 15px;
      font-weight: 600;
      color: var(--text-primary);
      display: block;
      margin-bottom: 10px;
      line-height: 1.4;
    }

    .product-name:hover {
      color: var(--primary);
    }

    .specs-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 12px;
    }

    .spec {
      background: var(--bg-secondary);
      color: var(--text-secondary);
      padding: 3px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 500;
    }

    .price-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 16px;
    }

    .price {
      font-size: 18px;
      font-weight: 700;
      color: var(--danger);
    }

    .original-price {
      font-size: 13px;
      color: var(--text-light);
      text-decoration: line-through;
    }

    .card-actions {
      display: flex;
      gap: 8px;
    }

    .card-actions .btn {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      font-size: 13px;
    }

    .card-actions .material-icons {
      font-size: 16px;
    }

    .wishlist-footer {
      margin-top: 40px;
      display: flex;
      justify-content: center;
    }

    @media (max-width: 768px) {
      .wishlist-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
    }
  `]
})
export class WishlistComponent implements OnInit {
  constructor(
    public wishlistService: WishlistService,
    public authService: AuthService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.wishlistService.loadWishlist();
    }
  }

  removeFromWishlist(productId: number): void {
    this.wishlistService.remove(productId).subscribe();
  }

  addToCart(product: any): void {
    if (!this.cartService.addToCart(product, 1)) {
      alert('Vui lòng đăng nhập để thêm vào giỏ hàng');
    }
  }

  getDiscount(product: any): number {
    if (!product.salePrice) return 0;
    return Math.round((1 - product.salePrice / product.price) * 100);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = 'https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image';
  }
}
