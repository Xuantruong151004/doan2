import {
  Router
} from "./chunk-P4B6ZKFU.js";
import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  computed,
  signal,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-UKAQQTWP.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  // ==================== CONSTRUCTOR ====================
  /**
   * Constructor - Hàm khởi tạo service
   * @param http - HttpClient để gọi API
   * @param router - Router để điều hướng trang
   *
   * Dependency Injection (DI):
   * Angular tự động tạo và truyền các instance của HttpClient và Router
   */
  constructor(http, router) {
    this.http = http;
    this.router = router;
    this.apiUrl = `${environment.apiUrl}/auth`;
    this.currentUser = signal(null);
    this.token = signal(null);
    this.isLoggedIn = computed(() => !!this.token());
    this.user = computed(() => this.currentUser());
    this.loadStoredAuth();
  }
  // ==================== PRIVATE METHODS (Phương thức nội bộ) ====================
  /**
   * Khôi phục phiên đăng nhập từ localStorage
   * Được gọi khi ứng dụng khởi động để giữ user đăng nhập
   * sau khi refresh trang hoặc mở lại trình duyệt
   */
  loadStoredAuth() {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (storedToken && storedUser) {
      this.token.set(storedToken);
      this.currentUser.set(JSON.parse(storedUser));
    }
  }
  // ==================== PUBLIC METHODS (Phương thức công khai) ====================
  /**
   * Đăng ký tài khoản mới cho khách hàng
   * @param data - Object chứa thông tin đăng ký:
   *   - email: Email đăng ký (bắt buộc)
   *   - password: Mật khẩu (bắt buộc)
   *   - fullName: Họ tên đầy đủ (bắt buộc)
   *   - phone: Số điện thoại (tùy chọn)
   * @returns Observable<AuthResponse> - Luồng dữ liệu chứa kết quả đăng ký
   *
   * Flow:
   * 1. Gửi POST request đến /auth/customer/register
   * 2. Khi nhận response thành công, gọi handleAuthResponse để lưu token và user
   * 3. Component gọi method này sẽ subscribe để nhận kết quả
   */
  register(data) {
    return this.http.post(`${this.apiUrl}/customer/register`, data).pipe(
      // tap: Thực hiện side-effect (lưu token) mà không thay đổi response
      tap((response) => this.handleAuthResponse(response))
    );
  }
  /**
   * Đăng nhập với email và mật khẩu
   * @param email - Email đăng nhập
   * @param password - Mật khẩu
   * @returns Observable<AuthResponse> - Luồng dữ liệu chứa kết quả đăng nhập
   *
   * Flow:
   * 1. Gửi POST request đến /auth/customer/login
   * 2. Backend xác thực và trả về JWT token + thông tin user
   * 3. handleAuthResponse lưu token vào signal và localStorage
   */
  login(email, password) {
    return this.http.post(`${this.apiUrl}/customer/login`, { email, password }).pipe(tap((response) => this.handleAuthResponse(response)));
  }
  /**
   * Đăng xuất người dùng
   * Thực hiện các bước:
   * 1. Xóa token và user khỏi signals (cập nhật state)
   * 2. Xóa dữ liệu khỏi localStorage (xóa phiên lưu trữ)
   * 3. Điều hướng về trang chủ
   *
   * Lưu ý: Không cần gọi API backend vì JWT là stateless
   */
  logout() {
    this.token.set(null);
    this.currentUser.set(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    this.router.navigate(["/"]);
  }
  /**
   * Lấy JWT token hiện tại
   * @returns Token string hoặc null nếu chưa đăng nhập
   *
   * Sử dụng trong:
   * - HTTP Interceptor để gắn token vào header Authorization
   * - Kiểm tra trạng thái xác thực
   */
  getToken() {
    return this.token();
  }
  /**
   * Xử lý response sau khi đăng nhập/đăng ký thành công
   * @param response - Response từ API chứa accessToken và user
   *
   * Thực hiện:
   * 1. Kiểm tra response có đầy đủ dữ liệu
   * 2. Cập nhật signals với dữ liệu mới
   * 3. Lưu vào localStorage để persist (duy trì) phiên đăng nhập
   */
  handleAuthResponse(response) {
    if (response.accessToken && response.user) {
      this.token.set(response.accessToken);
      this.currentUser.set(response.user);
      localStorage.setItem("token", response.accessToken);
      localStorage.setItem("user", JSON.stringify(response.user));
    }
  }
  static {
    this.\u0275fac = function AuthService_Factory(t) {
      return new (t || _AuthService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(Router));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};

export {
  AuthService
};
//# sourceMappingURL=chunk-CYCM4AK6.js.map
