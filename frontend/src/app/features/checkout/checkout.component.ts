import { Component, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { CartService } from '../../core/services/cart.service';
import { OrderService, CreateOrderDto } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <section class="checkout-page">
      <div class="container">
        <h1>Thanh toán</h1>

        <div class="checkout-layout">
          <!-- Form -->
          <div class="checkout-form">
            <h2>Thông tin giao hàng</h2>
            <form (ngSubmit)="placeOrder()">
              <div class="form-group">
                <label class="form-label">Họ tên *</label>
                <input type="text" class="form-control" [(ngModel)]="orderData.shippingName" name="name" required>
              </div>
              <div class="form-group">
                <label class="form-label">Số điện thoại *</label>
                <input type="tel" class="form-control" [(ngModel)]="orderData.shippingPhone" name="phone" required>
              </div>
              <div class="form-group">
                <label class="form-label">Địa chỉ *</label>
                <textarea class="form-control" [(ngModel)]="orderData.shippingAddress" name="address" rows="3" required></textarea>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Tỉnh/Thành phố</label>
                  <input type="text" class="form-control" [(ngModel)]="orderData.shippingCity" name="city">
                </div>
                <div class="form-group">
                  <label class="form-label">Quận/Huyện</label>
                  <input type="text" class="form-control" [(ngModel)]="orderData.shippingDistrict" name="district">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Ghi chú</label>
                <textarea class="form-control" [(ngModel)]="orderData.notes" name="notes" rows="2" placeholder="Ghi chú về đơn hàng..."></textarea>
              </div>

              <h2>Phương thức thanh toán</h2>
              <div class="payment-methods">
                <label class="payment-option">
                  <input type="radio" name="payment" value="cod" [(ngModel)]="orderData.paymentMethod">
                  <span class="payment-label">
                    <span class="material-icons">local_shipping</span>
                    Thanh toán khi nhận hàng (COD)
                  </span>
                </label>
                <label class="payment-option">
                  <input type="radio" name="payment" value="bank_transfer" [(ngModel)]="orderData.paymentMethod">
                  <span class="payment-label">
                    <span class="material-icons">account_balance</span>
                    Chuyển khoản ngân hàng
                  </span>
                </label>
              </div>

              <button type="submit" class="btn btn-primary btn-lg" [disabled]="loading">
                {{ loading ? 'Đang xử lý...' : 'Đặt hàng' }}
              </button>
            </form>
          </div>

          <!-- Order Summary -->
          <div class="order-summary">
            <h2>Đơn hàng của bạn</h2>
            @if (cartService.buyNowMode()) {
              <div class="buy-now-badge">
                <span class="material-icons">flash_on</span>
                Mua ngay
              </div>
            }
            <div class="order-items">
              @for (item of checkoutItems(); track item.product.id) {
                <div class="order-item">
                  <img [src]="item.product.imageUrl || 'https://via.placeholder.com/60'" [alt]="item.product.name">
                  <div class="item-info">
                    <span class="name">{{ item.product.name }}</span>
                    <span class="qty">x{{ item.quantity }}</span>
                  </div>
                  <span class="price">{{ formatPrice((item.product.salePrice || item.product.price) * item.quantity) }}</span>
                </div>
              }
            </div>
            <div class="summary-row">
              <span>Tạm tính</span>
              <span>{{ formatPrice(checkoutSubtotal()) }}</span>
            </div>
            <div class="summary-row">
              <span>Phí vận chuyển</span>
              <span>Miễn phí</span>
            </div>
            <div class="summary-row total">
              <span>Tổng cộng</span>
              <span>{{ formatPrice(checkoutSubtotal()) }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .checkout-page {
      padding: 40px 0;
    }

    .checkout-page h1 {
      font-size: 32px;
      font-weight: 700;
      margin-bottom: 30px;
    }

    .checkout-layout {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 40px;
    }

    .checkout-form {
      background: white;
      padding: 30px;
      border-radius: var(--border-radius);
    }

    .checkout-form h2 {
      font-size: 18px;
      margin-bottom: 20px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .payment-methods {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 30px;
    }

    .payment-option {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
      cursor: pointer;
    }

    .payment-option:has(input:checked) {
      border-color: var(--primary);
      background: rgba(37, 99, 235, 0.05);
    }

    .payment-label {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .order-summary {
      background: white;
      padding: 24px;
      border-radius: var(--border-radius);
      height: fit-content;
      position: sticky;
      top: 90px;
    }

    .order-summary h2 {
      font-size: 18px;
      margin-bottom: 20px;
    }

    .buy-now-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(135deg, #f97316, #ea580c);
      color: white;
      padding: 8px 16px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 14px;
      margin-bottom: 16px;
      width: fit-content;
    }

    .buy-now-badge .material-icons {
      font-size: 18px;
    }

    .order-items {
      margin-bottom: 20px;
    }

    .order-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--border-color);
    }

    .order-item img {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: var(--border-radius-sm);
    }

    .order-item .item-info {
      flex: 1;
    }

    .order-item .name {
      display: block;
      font-weight: 500;
      font-size: 14px;
    }

    .order-item .qty {
      font-size: 13px;
      color: var(--text-secondary);
    }

    .order-item .price {
      font-weight: 600;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
    }

    .summary-row.total {
      border-top: 1px solid var(--border-color);
      margin-top: 10px;
      padding-top: 16px;
      font-size: 18px;
      font-weight: 700;
      color: var(--danger);
    }

    @media (max-width: 768px) {
      .checkout-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CheckoutComponent {
  loading = false;

  orderData: Partial<CreateOrderDto> = {
    shippingName: '',
    shippingPhone: '',
    shippingAddress: '',
    shippingCity: '',
    shippingDistrict: '',
    paymentMethod: 'cod',
    notes: '',
  };

  // Computed signals for checkout - support both cart and buy-now modes
  checkoutItems = computed(() => {
    if (this.cartService.buyNowMode()) {
      const item = this.cartService.getBuyNowItem();
      return item ? [item] : [];
    }
    return this.cartService.cartItems();
  });

  checkoutSubtotal = computed(() => {
    if (this.cartService.buyNowMode()) {
      return this.cartService.buyNowSubtotal();
    }
    return this.cartService.subtotal();
  });

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router,
  ) {
    // Pre-fill with user info if available
    const user = this.authService.user();
    if (user) {
      this.orderData.shippingName = user.fullName;
      this.orderData.shippingPhone = user.phone || '';
      this.orderData.shippingAddress = user.address || '';
      this.orderData.shippingCity = user.city || '';
      this.orderData.shippingDistrict = user.district || '';
    }
  }

  placeOrder(): void {
    if (!this.orderData.shippingName || !this.orderData.shippingPhone || !this.orderData.shippingAddress) {
      alert('Vui lòng điền đầy đủ thông tin giao hàng');
      return;
    }

    const items = this.checkoutItems();
    if (items.length === 0) {
      alert('Không có sản phẩm nào để thanh toán');
      return;
    }

    this.loading = true;
    const isBuyNowMode = this.cartService.buyNowMode();

    const orderDto: CreateOrderDto = {
      items: items.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
      })),
      shippingName: this.orderData.shippingName!,
      shippingPhone: this.orderData.shippingPhone!,
      shippingAddress: this.orderData.shippingAddress!,
      shippingCity: this.orderData.shippingCity,
      shippingDistrict: this.orderData.shippingDistrict,
      paymentMethod: this.orderData.paymentMethod,
      notes: this.orderData.notes,
    };

    this.orderService.createOrder(orderDto).subscribe({
      next: (order) => {
        // Clear based on mode
        if (isBuyNowMode) {
          this.cartService.clearBuyNowItem();
        } else {
          this.cartService.clearCart();
        }
        this.router.navigate(['/account'], { queryParams: { orderSuccess: order.orderCode } });
      },
      error: (err) => {
        this.loading = false;
        alert('Đã có lỗi xảy ra. Vui lòng thử lại.');
      },
    });
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  }
}
