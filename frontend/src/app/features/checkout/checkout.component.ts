import { Component, computed, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { CartService } from '../../core/services/cart.service';
import { OrderService, CreateOrderDto } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { VoucherService } from '../../core/services/voucher.service';
import { Voucher } from '../../core/models';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <section class="checkout-page">
      <div class="container">
        <h1>Thanh toán</h1>

        @if (!orderSuccess) {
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
                      <span class="payment-icon-wrap cod"><span class="material-icons">local_shipping</span></span>
                      <span>
                        <strong>Thanh toán khi nhận hàng (COD)</strong>
                        <small>Thanh toán bằng tiền mặt khi nhận hàng</small>
                      </span>
                    </span>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="bank_transfer" [(ngModel)]="orderData.paymentMethod">
                    <span class="payment-label">
                      <span class="payment-icon-wrap bank"><span class="material-icons">account_balance</span></span>
                      <span>
                        <strong>Chuyẻn khoản ngân hàng</strong>
                        <small>Quét mã QR VietQR sau khi đặt hàng</small>
                      </span>
                    </span>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="vnpay" [(ngModel)]="orderData.paymentMethod">
                    <span class="payment-label">
                      <span class="payment-icon-wrap vnpay"><span class="material-icons">credit_card</span></span>
                      <span>
                        <strong>VNPay</strong>
                        <small>Thanh toán qua VNPay — ATM, Thẻ quốc tế, QR Code</small>
                      </span>
                      <span class="payment-badge">Popular</span>
                    </span>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="momo" [(ngModel)]="orderData.paymentMethod">
                    <span class="payment-label">
                      <span class="payment-icon-wrap momo"><span class="material-icons">account_balance_wallet</span></span>
                      <span>
                        <strong>Ví MoMo</strong>
                        <small>Thanh toán qua ứng dụng MoMo</small>
                      </span>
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

              <!-- Voucher Section -->
              <div class="voucher-section">
                <h3>
                  <span class="material-icons">local_offer</span>
                  Mã giảm giá
                </h3>

                @if (!appliedVoucher()) {
                  <div class="voucher-input-row">
                    <input
                      type="text"
                      class="form-control voucher-input"
                      [(ngModel)]="voucherCode"
                      placeholder="Nhập mã voucher..."
                      [disabled]="voucherLoading"
                    >
                    <button
                      type="button"
                      class="btn btn-primary voucher-apply-btn"
                      (click)="applyVoucher()"
                      [disabled]="!voucherCode || voucherLoading"
                    >
                      {{ voucherLoading ? '...' : 'Áp dụng' }}
                    </button>
                  </div>

                  @if (voucherError) {
                    <div class="voucher-error">
                      <span class="material-icons">error_outline</span>
                      {{ voucherError }}
                    </div>
                  }

                  <!-- Available Vouchers Toggle -->
                  <button type="button" class="voucher-list-toggle" (click)="toggleVoucherList()">
                    <span class="material-icons">{{ showVoucherList ? 'expand_less' : 'expand_more' }}</span>
                    {{ showVoucherList ? 'Ẩn' : 'Xem' }} voucher khả dụng ({{ availableVouchers().length }})
                  </button>

                  @if (showVoucherList) {
                    <div class="voucher-list">
                      @if (availableVouchers().length === 0) {
                        <div class="voucher-empty">Không có voucher khả dụng</div>
                      }
                      @for (v of availableVouchers(); track v.id) {
                        <div class="voucher-card" (click)="selectVoucher(v)">
                          <div class="voucher-card-left">
                            <span class="voucher-badge" [class]="'type-' + v.type">
                              @if (v.type === 'percentage') {
                                -{{ v.value }}%
                              } @else if (v.type === 'fixed_amount') {
                                -{{ formatCompact(v.value) }}
                              } @else {
                                Free Ship
                              }
                            </span>
                          </div>
                          <div class="voucher-card-right">
                            <span class="voucher-card-name">{{ v.name }}</span>
                            <span class="voucher-card-code">{{ v.code }}</span>
                            <span class="voucher-card-condition">
                              @if (v.minOrderAmount > 0) {
                                Đơn tối thiểu {{ formatCompact(v.minOrderAmount) }}
                              }
                              · HSD: {{ formatShortDate(v.endDate) }}
                            </span>
                          </div>
                          <span class="material-icons voucher-card-arrow">chevron_right</span>
                        </div>
                      }
                    </div>
                  }
                } @else {
                  <!-- Applied Voucher -->
                  <div class="voucher-applied">
                    <div class="voucher-applied-info">
                      <span class="material-icons voucher-check">check_circle</span>
                      <div>
                        <span class="voucher-applied-code">{{ appliedVoucher().voucher.code }}</span>
                        <span class="voucher-applied-msg">{{ appliedVoucher().message }}</span>
                      </div>
                    </div>
                    <button type="button" class="voucher-remove-btn" (click)="removeVoucher()">
                      <span class="material-icons">close</span>
                    </button>
                  </div>
                }
              </div>

              <div class="summary-row">
                <span>Tạm tính</span>
                <span>{{ formatPrice(checkoutSubtotal()) }}</span>
              </div>
              @if (appliedVoucher()) {
                <div class="summary-row discount-row">
                  <span>Giảm giá voucher</span>
                  <span class="discount-amount">-{{ formatPrice(appliedVoucher().discountAmount) }}</span>
                </div>
              }
              <div class="summary-row">
                <span>Phí vận chuyển</span>
                <span>{{ formatPrice(shippingFee) }}</span>
              </div>
              <div class="summary-row total">
                <span>Tổng cộng</span>
                <span>{{ formatPrice(finalTotal()) }}</span>
              </div>
            </div>
          </div>
        } @else {
          <!-- Order Success View -->
          <div class="success-view fade-in">
            <span class="material-icons success-icon">check_circle</span>
            <h2>Đặt hàng thành công!</h2>
            <p class="subtitle">Cảm ơn bạn đã mua sắm tại PhoneShop. Mã đơn hàng của bạn là: <strong>{{ createdOrder?.orderCode }}</strong></p>

            @if (createdOrder?.paymentMethod === 'bank_transfer') {
              <div class="bank-transfer-info">
                <h3><span class="material-icons">qr_code_scanner</span> Hướng dẫn thanh toán</h3>
                <p>Vui lòng quét mã QR dưới đây hoặc chuyển khoản theo thông tin bên cạnh để hoàn tất đơn hàng.</p>
                
                <div class="transfer-box">
                  <div class="qr-code">
                    <img [src]="'https://img.vietqr.io/image/mbbank-0327488620-compact.png?amount=' + createdOrder?.totalAmount + '&addInfo=' + createdOrder?.orderCode + '&accountName=NGUYEN%20VAN%20B'" alt="QR Code Thanh Toán">
                  </div>
                  <div class="bank-details">
                    <div class="detail-row">
                      <span class="label">Ngân hàng:</span>
                      <span class="value">MB Bank</span>
                    </div>
                    <div class="detail-row">
                      <span class="label">Chủ tài khoản:</span>
                      <span class="value">NGUYEN VAN B</span>
                    </div>
                    <div class="detail-row">
                      <span class="label">Số tài khoản:</span>
                      <span class="value highlight">0327488620</span>
                    </div>
                    <div class="detail-row">
                      <span class="label">Số tiền:</span>
                      <span class="value highlight price">{{ formatPrice(createdOrder?.totalAmount || 0) }}</span>
                    </div>
                    <div class="detail-row">
                      <span class="label">Nội dung CK:</span>
                      <span class="value highlight note">{{ createdOrder?.orderCode }}</span>
                    </div>
                    <div class="alert alert-warning mt-2">
                      <span class="material-icons">info</span>
                      <small>Đơn hàng sẽ được xử lý tự động sau khi chúng tôi nhận được thanh toán.</small>
                    </div>
                  </div>
                </div>
              </div>
            } @else {
              <div class="cod-info">
                <span class="material-icons">local_shipping</span>
                <p>Chúng tôi sẽ sớm liên hệ với bạn để xác nhận đơn hàng và tiến hành giao hàng.</p>
              </div>
            }

            <div class="success-actions">
              <button routerLink="/account" [queryParams]="{ tab: 'orders' }" class="btn btn-primary">Xem đơn hàng của tôi</button>
              <button routerLink="/products" class="btn btn-secondary">Tiếp tục mua sắm</button>
            </div>
          </div>
        }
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
      gap: 12px;
      flex: 1;
    }

    .payment-label > span:nth-child(2) {
      flex: 1;
    }

    .payment-label strong { display: block; font-size: 14px; font-weight: 600; }
    .payment-label small { font-size: 12px; color: var(--text-secondary); }

    .payment-icon-wrap {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .payment-icon-wrap .material-icons { font-size: 22px; }
    .payment-icon-wrap.cod { background: #fff7ed; color: #ea580c; }
    .payment-icon-wrap.bank { background: #eff6ff; color: var(--primary); }
    .payment-icon-wrap.vnpay { background: #fff1f2; color: #e11d48; }
    .payment-icon-wrap.momo { background: #fdf0ff; color: #a21caf; }

    .payment-badge {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: white;
      font-size: 10px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 20px;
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

    /* ===== Voucher Section ===== */
    .voucher-section {
      border-top: 1px solid var(--border-color);
      padding-top: 16px;
      margin-bottom: 16px;
    }

    .voucher-section h3 {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 15px;
      font-weight: 600;
      margin-bottom: 12px;
      color: var(--text-primary);
    }

    .voucher-section h3 .material-icons {
      font-size: 20px;
      color: var(--primary);
    }

    .voucher-input-row {
      display: flex;
      gap: 8px;
    }

    .voucher-input {
      flex: 1;
      text-transform: uppercase;
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .voucher-apply-btn {
      white-space: nowrap;
      padding: 8px 16px !important;
      font-size: 13px !important;
    }

    .voucher-error {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
      padding: 8px 12px;
      background: rgba(239, 68, 68, 0.08);
      color: var(--danger);
      border-radius: var(--border-radius-sm);
      font-size: 13px;
    }

    .voucher-error .material-icons {
      font-size: 16px;
    }

    .voucher-list-toggle {
      display: flex;
      align-items: center;
      gap: 4px;
      border: none;
      background: none;
      color: var(--primary);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      padding: 8px 0;
      margin-top: 4px;
    }

    .voucher-list-toggle .material-icons {
      font-size: 18px;
    }

    .voucher-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 260px;
      overflow-y: auto;
      padding: 4px 0;
    }

    .voucher-empty {
      text-align: center;
      padding: 16px;
      color: var(--text-secondary);
      font-size: 13px;
    }

    .voucher-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
      cursor: pointer;
      transition: all 0.2s;
    }

    .voucher-card:hover {
      border-color: var(--primary);
      background: rgba(37, 99, 235, 0.03);
    }

    .voucher-card-left {
      flex-shrink: 0;
    }

    .voucher-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 60px;
      padding: 6px 10px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 700;
      color: white;
    }

    .voucher-badge.type-percentage {
      background: linear-gradient(135deg, #f97316, #ea580c);
    }

    .voucher-badge.type-fixed_amount {
      background: linear-gradient(135deg, #3b82f6, #2563eb);
    }

    .voucher-badge.type-free_shipping {
      background: linear-gradient(135deg, #10b981, #059669);
    }

    .voucher-card-right {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .voucher-card-name {
      font-weight: 600;
      font-size: 13px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .voucher-card-code {
      font-size: 12px;
      color: var(--primary);
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .voucher-card-condition {
      font-size: 11px;
      color: var(--text-secondary);
    }

    .voucher-card-arrow {
      color: var(--text-light);
      font-size: 20px;
    }

    /* Applied voucher */
    .voucher-applied {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px;
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.3);
      border-radius: var(--border-radius-sm);
    }

    .voucher-applied-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .voucher-check {
      color: var(--success);
      font-size: 22px;
    }

    .voucher-applied-code {
      display: block;
      font-weight: 700;
      font-size: 14px;
      color: var(--text-primary);
      letter-spacing: 0.5px;
    }

    .voucher-applied-msg {
      display: block;
      font-size: 12px;
      color: var(--success);
      font-weight: 500;
    }

    .voucher-remove-btn {
      border: none;
      background: none;
      cursor: pointer;
      color: var(--text-secondary);
      padding: 4px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }

    .voucher-remove-btn:hover {
      background: rgba(239, 68, 68, 0.1);
      color: var(--danger);
    }

    /* Discount row */
    .discount-row {
      color: var(--success);
    }

    .discount-amount {
      font-weight: 600;
      color: var(--success);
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

    /* Success View Styles */
    .success-view {
      background: white;
      border-radius: var(--border-radius);
      padding: 60px 40px;
      text-align: center;
      max-width: 800px;
      margin: 0 auto;
      box-shadow: var(--shadow);
    }

    .success-icon {
      font-size: 80px;
      color: var(--success);
      margin-bottom: 20px;
    }

    .success-view h2 {
      font-size: 28px;
      font-weight: 800;
      color: var(--text-primary);
      margin-bottom: 12px;
    }

    .subtitle {
      font-size: 16px;
      color: var(--text-secondary);
      margin-bottom: 40px;
    }

    .subtitle strong {
      color: var(--primary);
      font-size: 18px;
    }

    .bank-transfer-info {
      background: var(--bg-secondary);
      border-radius: var(--border-radius-sm);
      padding: 30px;
      text-align: left;
      margin-bottom: 40px;
    }

    .bank-transfer-info h3 {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 18px;
      margin-bottom: 12px;
      color: var(--text-primary);
    }

    .bank-transfer-info > p {
      color: var(--text-secondary);
      margin-bottom: 24px;
    }

    .transfer-box {
      display: flex;
      gap: 30px;
      align-items: center;
      background: white;
      padding: 24px;
      border-radius: var(--border-radius-sm);
      border: 1px dashed var(--border-color);
    }

    .qr-code {
      flex-shrink: 0;
      background: white;
      padding: 10px;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-sm);
    }

    .qr-code img {
      width: 180px;
      height: 180px;
      object-fit: contain;
    }

    .bank-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .detail-row {
      display: flex;
      align-items: center;
    }

    .detail-row .label {
      width: 120px;
      color: var(--text-secondary);
      font-size: 14px;
    }

    .detail-row .value {
      font-weight: 500;
      color: var(--text-primary);
    }

    .detail-row .value.highlight {
      font-weight: 700;
      font-size: 16px;
    }

    .detail-row .value.price {
      color: var(--danger);
      font-size: 18px;
    }

    .detail-row .value.note {
      color: var(--primary);
    }

    .alert {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 12px;
      border-radius: var(--border-radius-sm);
      background: rgba(245, 158, 11, 0.1);
      color: var(--warning);
    }
    
    .alert .material-icons {
      font-size: 18px;
    }

    .cod-info {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      padding: 30px;
      background: var(--bg-secondary);
      border-radius: var(--border-radius-sm);
      margin-bottom: 40px;
      color: var(--text-secondary);
    }

    .cod-info .material-icons {
      font-size: 48px;
      color: var(--primary);
    }

    .success-actions {
      display: flex;
      justify-content: center;
      gap: 16px;
    }

    @media (max-width: 768px) {
      .checkout-layout {
        grid-template-columns: 1fr;
      }
      
      .transfer-box {
        flex-direction: column;
        text-align: center;
      }
      
      .detail-row {
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }
      
      .detail-row .label {
        width: auto;
      }
      
      .success-actions {
        flex-direction: column;
      }
    }
  `]
})
/**
 * CHECKOUT COMPONENT - Trang thanh toán
 * Chức năng: Nhập thông tin giao hàng, chọn phương thức thanh toán, áp dụng voucher, đặt hàng
 * Hỗ trợ 2 mode: Giỏ hàng thường và Mua ngay (Buy Now)
 */
export class CheckoutComponent {
  loading = false;                        // Trạng thái đang xử lý
  orderSuccess = false;                   // Trạng thái thành công
  createdOrder: any = null;               // Lưu đơn hàng vừa tạo
  apiUrl = '';                            // URL API (set trong constructor)

  // Voucher state
  voucherCode = '';                       // Mã voucher nhập từ input
  voucherLoading = false;                 // Đang validate voucher
  voucherError = '';                      // Lỗi validate
  appliedVoucher = signal<any>(null);             // Voucher đã áp dụng (VoucherValidation)
  showVoucherList = false;                // Toggle danh sách voucher
  availableVouchers = signal<Voucher[]>([]); // Danh sách voucher khả dụng

  // Dữ liệu form giao hàng
  orderData: Partial<CreateOrderDto> = {
    shippingName: '',                     // Tên người nhận
    shippingPhone: '',                    // SĐT
    shippingAddress: '',                  // Địa chỉ
    shippingCity: '',                     // Tỉnh/TP
    shippingDistrict: '',                 // Quận/Huyện
    paymentMethod: 'cod',                 // Phương thức TT (COD mặc định)
    notes: '',                            // Ghi chú
  };

  // Lấy danh sách SP để checkout (từ giỏ hàng hoặc từ Buy Now)
  checkoutItems = computed(() => {
    if (this.cartService.buyNowMode()) {
      const item = this.cartService.getBuyNowItem();
      return item ? [item] : [];
    }
    return this.cartService.cartItems();
  });

  // Tổng tiền checkout (trước giảm giá)
  checkoutSubtotal = computed(() => {
    if (this.cartService.buyNowMode()) return this.cartService.buyNowSubtotal();
    return this.cartService.subtotal();
  });

  // Phí vận chuyển mặc định
  shippingFee = 30000;

  // Tổng tiền sau giảm giá
  finalTotal = computed(() => {
    const subtotal = this.checkoutSubtotal();
    const discount = this.appliedVoucher()?.discountAmount || 0;
    return Math.max(0, subtotal + this.shippingFee - discount);
  });

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private voucherService: VoucherService,
    private router: Router,
    private http: HttpClient,
  ) {
    // URL cơ bản API
    this.apiUrl = environment.apiUrl;
    // Tự động điền thông tin user nếu đã đăng nhập
    const user = this.authService.user();
    if (user) {
      this.orderData.shippingName = user.fullName;
      this.orderData.shippingPhone = user.phone || '';
      this.orderData.shippingAddress = user.address || '';
      this.orderData.shippingCity = user.city || '';
      this.orderData.shippingDistrict = user.district || '';
    }

    // Load danh sách voucher khả dụng
    this.loadAvailableVouchers();
  }

  /** Load danh sách voucher khả dụng */
  loadAvailableVouchers(): void {
    this.voucherService.getAvailableVouchers().subscribe({
      next: (vouchers) => this.availableVouchers.set(vouchers),
      error: () => this.availableVouchers.set([]),
    });
  }

  /** Áp dụng mã voucher */
  applyVoucher(): void {
    if (!this.voucherCode.trim()) return;

    this.voucherLoading = true;
    this.voucherError = '';

    this.voucherService.validateVoucher(this.voucherCode.trim(), this.checkoutSubtotal()).subscribe({
      next: (result) => {
        this.appliedVoucher.set(result);
        this.voucherError = '';
        this.voucherLoading = false;
        this.showVoucherList = false;
      },
      error: (err) => {
        this.voucherError = err.error?.message || 'Mã voucher không hợp lệ';
        this.voucherLoading = false;
      },
    });
  }

  /** Chọn voucher từ danh sách */
  selectVoucher(voucher: Voucher): void {
    this.voucherCode = voucher.code;
    this.applyVoucher();
  }

  /** Xóa voucher đã áp dụng */
  removeVoucher(): void {
    this.appliedVoucher.set(null);
    this.voucherCode = '';
    this.voucherError = '';
  }

  /** Toggle hiển thị danh sách voucher */
  toggleVoucherList(): void {
    this.showVoucherList = !this.showVoucherList;
  }

  placeOrder(): void {                    // Đặt hàng
    // Validate form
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

    // Tạo DTO đơn hàng
    const orderDto: CreateOrderDto = {
      items: items.map(item => ({ productId: item.product.id, quantity: item.quantity })),
      shippingName: this.orderData.shippingName!,
      shippingPhone: this.orderData.shippingPhone!,
      shippingAddress: this.orderData.shippingAddress!,
      shippingCity: this.orderData.shippingCity,
      shippingDistrict: this.orderData.shippingDistrict,
      paymentMethod: this.orderData.paymentMethod,
      notes: this.orderData.notes,
      shippingFee: this.shippingFee,
    };

    // Gửi voucherCode nếu có
    const currentVoucher = this.appliedVoucher();
    if (currentVoucher) {
      orderDto.voucherCode = currentVoucher.voucher.code;
    }

    // Gọi API tạo đơn
    this.orderService.createOrder(orderDto).subscribe({
      next: (order) => {
        // Xóa giỏ/buy-now sau khi đặt thành công
        if (isBuyNowMode) { this.cartService.clearBuyNowItem(); }
        else { this.cartService.clearCart(); }

        this.createdOrder = order;
        this.loading = false;

        // Xử lý VNPay / MoMo — redirect đến trang thanh toán
        const method = this.orderData.paymentMethod;
        if (method === 'vnpay' || method === 'momo') {
          this.initiateOnlinePayment(order.id, method);
        } else {
          this.orderSuccess = true;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
      error: (err) => {
        this.loading = false;
        alert('Đã có lỗi xảy ra. Vui lòng thử lại.');
      },
    });
  }

  /** Khởi tạo thanh toán online VNPay/MoMo */
  initiateOnlinePayment(orderId: number, provider: string): void {
    const returnUrl = `${window.location.origin}/account?tab=orders`;
    const endpoint = provider === 'vnpay'
      ? `/payments/vnpay/create-url`
      : `/payments/momo/create`;

    this.http.post<{ paymentUrl: string }>(
      `${this.apiUrl}${endpoint}`,
      { orderId, returnUrl }
    ).subscribe({
      next: (res) => {
        if (res?.paymentUrl) {
          window.location.href = res.paymentUrl;
        } else {
          this.orderSuccess = true;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
      error: () => {
        // Nếu API payment chưa sẵn, fallback hiển thị thành công
        this.orderSuccess = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  formatPrice(price: number): string {    // Format giá VND
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  }

  formatCompact(amount: number): string { // Format gọn (1.000.000 → 1tr)
    if (amount >= 1000000) return (amount / 1000000).toFixed(0) + 'tr';
    if (amount >= 1000) return (amount / 1000).toFixed(0) + 'k';
    return amount.toLocaleString('vi-VN') + 'đ';
  }

  formatShortDate(date: Date): string {   // Format ngày ngắn
    return new Date(date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  }
}
