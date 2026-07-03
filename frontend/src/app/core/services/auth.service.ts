/**
 * =============================================================================
 * AUTH SERVICE - Dịch vụ xác thực người dùng
 * =============================================================================
 * Service này quản lý toàn bộ logic xác thực trong ứng dụng Angular bao gồm:
 * - Đăng ký tài khoản mới (register)
 * - Đăng nhập (login)
 * - Đăng xuất (logout)
 * - Quản lý trạng thái đăng nhập
 * - Lưu trữ và khôi phục phiên đăng nhập từ localStorage
 * =============================================================================
 */

// ==================== IMPORT CÁC MODULE CẦN THIẾT ====================

// Injectable: Decorator đánh dấu class có thể được inject (tiêm) vào các component/service khác
// signal: Reactive primitive của Angular để quản lý state (trạng thái)
// computed: Tạo giá trị được tính toán tự động từ các signal khác
import { Injectable, signal, computed } from '@angular/core';

// HttpClient: Service của Angular để thực hiện các HTTP requests (GET, POST, PUT, DELETE)
import { HttpClient } from '@angular/common/http';

// Router: Service điều hướng giữa các trang trong ứng dụng
import { Router } from '@angular/router';

// Observable: Đối tượng RxJS đại diện cho luồng dữ liệu bất đồng bộ
// tap: Operator RxJS để thực hiện side-effect mà không thay đổi dữ liệu
import { Observable, tap } from 'rxjs';

// Import URL API từ file cấu hình môi trường
import { environment } from '@environments/environment';

// Import các interface/type định nghĩa cấu trúc dữ liệu
import { User, AuthResponse } from '../models';

// ==================== ĐỊNH NGHĨA SERVICE ====================

/**
 * @Injectable decorator với providedIn: 'root' có nghĩa:
 * - Service này được đăng ký ở root level (toàn bộ ứng dụng)
 * - Chỉ có MỘT instance duy nhất (Singleton pattern)
 * - Tự động được inject mà không cần khai báo trong providers
 */
@Injectable({
    providedIn: 'root',
})
export class AuthService {
    // ==================== THUỘC TÍNH (PROPERTIES) ====================

    /**
     * URL endpoint cho các API xác thực
     * readonly: Không thể thay đổi sau khi khởi tạo
     * Ví dụ: http://localhost:3000/api/auth
     */
    private readonly apiUrl = `${environment.apiUrl}/auth`;

    /**
     * Signal lưu trữ thông tin người dùng hiện tại
     * - null: Chưa đăng nhập
     * - User object: Đã đăng nhập
     * Signal là reactive: Khi giá trị thay đổi, các component sử dụng sẽ tự động cập nhật
     */
    private currentUser = signal<User | null>(null);

    /**
     * Signal lưu trữ JWT token để xác thực với backend
     * Token này sẽ được gửi kèm trong header của mỗi HTTP request
     */
    private token = signal<string | null>(null);

    /**
     * Computed signal: Tự động tính toán và trả về true nếu đã đăng nhập
     * !!this.token() chuyển đổi:
     * - null/undefined/'' -> false
     * - 'any-string-value' -> true
     */
    isLoggedIn = computed(() => !!this.token());

    /**
     * Computed signal: Expose thông tin user ra bên ngoài (read-only)
     * Các component có thể đọc nhưng không thể trực tiếp thay đổi
     */
    user = computed(() => this.currentUser());

    // ==================== CONSTRUCTOR ====================

    /**
     * Constructor - Hàm khởi tạo service
     * @param http - HttpClient để gọi API
     * @param router - Router để điều hướng trang
     *
     * Dependency Injection (DI):
     * Angular tự động tạo và truyền các instance của HttpClient và Router
     */
    constructor(
        private http: HttpClient,
        private router: Router,
    ) {
        // Khi service được khởi tạo, tự động load thông tin đăng nhập đã lưu
        this.loadStoredAuth();
    }

    // ==================== PRIVATE METHODS (Phương thức nội bộ) ====================

    /**
     * Khôi phục phiên đăng nhập từ localStorage
     * Được gọi khi ứng dụng khởi động để giữ user đăng nhập
     * sau khi refresh trang hoặc mở lại trình duyệt
     */
    private loadStoredAuth(): void {
        // Lấy token đã lưu trong localStorage
        const storedToken = localStorage.getItem('token');
        // Lấy thông tin user đã lưu (dạng JSON string)
        const storedUser = localStorage.getItem('user');

        // Nếu cả hai đều tồn tại, khôi phục trạng thái đăng nhập
        if (storedToken && storedUser) {
            this.token.set(storedToken);
            // Parse JSON string thành User object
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
    register(data: { email: string; password: string; fullName: string; phone?: string }): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/customer/register`, data).pipe(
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
    login(email: string, password: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/customer/login`, { email, password }).pipe(
            tap((response) => this.handleAuthResponse(response))
        );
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
    logout(): void {
        // Reset signals về null
        this.token.set(null);
        this.currentUser.set(null);

        // Xóa khỏi localStorage để không tự động đăng nhập lại
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        // Chuyển hướng về trang chủ
        this.router.navigate(['/']);
    }

    /**
     * Lấy JWT token hiện tại
     * @returns Token string hoặc null nếu chưa đăng nhập
     *
     * Sử dụng trong:
     * - HTTP Interceptor để gắn token vào header Authorization
     * - Kiểm tra trạng thái xác thực
     */
    getToken(): string | null {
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
    private handleAuthResponse(response: AuthResponse): void {
        // Chỉ xử lý nếu response có đủ accessToken và user
        if (response.accessToken && response.user) {
            // Cập nhật reactive signals (UI sẽ tự động cập nhật)
            this.token.set(response.accessToken);
            this.currentUser.set(response.user);

            // Lưu vào localStorage để giữ đăng nhập khi refresh trang
            localStorage.setItem('token', response.accessToken);
            // JSON.stringify chuyển User object thành string để lưu trữ
            localStorage.setItem('user', JSON.stringify(response.user));
        }
    }
}
