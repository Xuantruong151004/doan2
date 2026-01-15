import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [RouterLink],
    template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <!-- Brand -->
          <div class="footer-section">
            <div class="footer-brand">
              <span class="logo-icon">📱</span>
              <span class="logo-text">PhoneShop</span>
            </div>
            <p class="footer-desc">
              Cửa hàng điện thoại chính hãng, giá tốt nhất thị trường. 
              Bảo hành chính hãng, hỗ trợ 24/7.
            </p>
          </div>

          <!-- Quick Links -->
          <div class="footer-section">
            <h4>Liên kết nhanh</h4>
            <ul>
              <li><a routerLink="/">Trang chủ</a></li>
              <li><a routerLink="/products">Sản phẩm</a></li>
              <li><a routerLink="/account">Tài khoản</a></li>
            </ul>
          </div>

          <!-- Policies -->
          <div class="footer-section">
            <h4>Chính sách</h4>
            <ul>
              <li><a href="#">Chính sách bảo hành</a></li>
              <li><a href="#">Chính sách đổi trả</a></li>
              <li><a href="#">Chính sách vận chuyển</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="footer-section">
            <h4>Liên hệ</h4>
            <ul class="contact-list">
              <li>
                <span class="material-icons">location_on</span>
                <span>123 Đường ABC, Quận 1, TP.HCM</span>
              </li>
              <li>
                <span class="material-icons">phone</span>
                <span>1900 1234</span>
              </li>
              <li>
                <span class="material-icons">email</span>
                <span>support&#64;phoneshop.vn</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Copyright -->
        <div class="footer-bottom">
          <p>&copy; 2024 PhoneShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
    styles: [`
    .footer {
      background: var(--bg-dark);
      color: white;
      padding: 60px 0 20px;
      margin-top: auto;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 40px;
    }

    .footer-brand {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 16px;
    }

    .logo-icon {
      font-size: 28px;
    }

    .logo-text {
      font-size: 24px;
      font-weight: 700;
      color: white;
    }

    .footer-desc {
      color: var(--text-light);
      line-height: 1.6;
    }

    .footer-section h4 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 20px;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
    }

    .footer-section ul li {
      margin-bottom: 12px;
    }

    .footer-section ul a {
      color: var(--text-light);
      transition: var(--transition-fast);
    }

    .footer-section ul a:hover {
      color: white;
    }

    .contact-list li {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text-light);
    }

    .contact-list .material-icons {
      font-size: 18px;
      color: var(--primary-light);
    }

    .footer-bottom {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      text-align: center;
      color: var(--text-light);
    }

    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 480px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class FooterComponent { }
