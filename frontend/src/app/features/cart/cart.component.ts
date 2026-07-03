import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="cart-page">
      <div class="container">
        <h1>Giỏ hàng</h1>

        @if (cartService.cartItems().length === 0) {
          <div class="empty-cart">
            <span class="material-icons">shopping_cart</span>
            <p>Giỏ hàng trống</p>
            <a routerLink="/products" class="btn btn-primary">Tiếp tục mua sắm</a>
          </div>
        } @else {
          <div class="cart-layout">
            <div class="cart-items">
              @for (item of cartService.cartItems(); track item.product.id) {
                <div class="cart-item">
                  <img [src]="item.product.imageUrl || 'https://via.placeholder.com/100x100'" [alt]="item.product.name" class="item-image">
                  <div class="item-info">
                    <a [routerLink]="['/products', item.product.slug]" class="item-name">{{ item.product.name }}</a>
                    <span class="item-brand">{{ item.product.brand }}</span>
                    <span class="item-price">{{ formatPrice(item.product.salePrice || item.product.price) }}</span>
                  </div>
                  <div class="item-quantity">
                    <button (click)="updateQuantity(item.product.id, item.quantity - 1)">-</button>
                    <span>{{ item.quantity }}</span>
                    <button (click)="updateQuantity(item.product.id, item.quantity + 1)">+</button>
                  </div>
                  <div class="item-subtotal">
                    {{ formatPrice((item.product.salePrice || item.product.price) * item.quantity) }}
                  </div>
                  <button class="remove-btn" (click)="removeItem(item.product.id)">
                    <span class="material-icons">delete</span>
                  </button>
                </div>
              }
            </div>

            <div class="cart-summary">
              <h3>Tóm tắt đơn hàng</h3>
              <div class="summary-row">
                <span>Tạm tính ({{ cartService.itemCount() }} sản phẩm)</span>
                <span>{{ formatPrice(cartService.subtotal()) }}</span>
              </div>
              <div class="summary-row">
                <span>Phí vận chuyển</span>
                <span>Miễn phí</span>
              </div>
              <div class="summary-row total">
                <span>Tổng cộng</span>
                <span class="total-price">{{ formatPrice(cartService.subtotal()) }}</span>
              </div>
              <a routerLink="/checkout" class="btn btn-primary btn-lg">
                Tiến hành thanh toán
              </a>
              <a routerLink="/products" class="continue-shopping">
                ← Tiếp tục mua sắm
              </a>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .cart-page {
      padding: 40px 0;
    }

    .cart-page h1 {
      font-size: 32px;
      font-weight: 700;
      margin-bottom: 30px;
    }

    .empty-cart {
      text-align: center;
      padding: 80px 20px;
      background: white;
      border-radius: var(--border-radius);
    }

    .empty-cart .material-icons {
      font-size: 80px;
      color: var(--text-light);
      margin-bottom: 16px;
    }

    .empty-cart p {
      font-size: 18px;
      color: var(--text-secondary);
      margin-bottom: 24px;
    }

    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 360px;
      gap: 30px;
    }

    .cart-items {
      background: white;
      border-radius: var(--border-radius);
      padding: 20px;
    }

    .cart-item {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 20px 0;
      border-bottom: 1px solid var(--border-color);
    }

    .cart-item:last-child {
      border-bottom: none;
    }

    .item-image {
      width: 100px;
      height: 100px;
      object-fit: cover;
      border-radius: var(--border-radius-sm);
    }

    .item-info {
      flex: 1;
    }

    .item-name {
      display: block;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 4px;
    }

    .item-brand {
      display: block;
      font-size: 13px;
      color: var(--text-light);
      margin-bottom: 8px;
    }

    .item-price {
      font-weight: 600;
      color: var(--danger);
    }

    .item-quantity {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
    }

    .item-quantity button {
      width: 36px;
      height: 36px;
      border: none;
      background: none;
      font-size: 18px;
      cursor: pointer;
    }

    .item-quantity span {
      width: 40px;
      text-align: center;
      font-weight: 600;
    }

    .item-subtotal {
      font-weight: 600;
      font-size: 16px;
      min-width: 120px;
      text-align: right;
    }

    .remove-btn {
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 8px;
    }

    .remove-btn:hover {
      color: var(--danger);
    }

    .cart-summary {
      background: white;
      border-radius: var(--border-radius);
      padding: 24px;
      height: fit-content;
      position: sticky;
      top: 90px;
    }

    .cart-summary h3 {
      font-size: 18px;
      margin-bottom: 20px;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid var(--border-color);
    }

    .summary-row.total {
      border-bottom: none;
      padding-top: 16px;
      font-size: 18px;
      font-weight: 600;
    }

    .total-price {
      color: var(--danger);
    }

    .cart-summary .btn {
      width: 100%;
      margin-top: 20px;
    }

    .continue-shopping {
      display: block;
      text-align: center;
      margin-top: 16px;
      color: var(--text-secondary);
    }

    @media (max-width: 768px) {
      .cart-layout {
        grid-template-columns: 1fr;
      }

      .cart-item {
        flex-wrap: wrap;
      }
    }
  `]
})
/**
 * CART COMPONENT - Trang giỏ hàng
 * Chức năng: Hiển thị SP trong giỏ, tăng/giảm SL, xóa SP, tính tổng tiền, chuyển checkout
 */
export class CartComponent {
  constructor(public cartService: CartService) { }

  updateQuantity(productId: number, quantity: number): void {  // Cập nhật SL SP
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: number): void {                        // Xóa SP khỏi giỏ
    this.cartService.removeFromCart(productId);
  }

  formatPrice(price: number): string {                         // Format giá VND
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }
}
