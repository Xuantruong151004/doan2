import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  HttpHeaders,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-UKAQQTWP.js";

// src/app/core/services/voucher.service.ts
var VoucherService = class _VoucherService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/vouchers`;
  }
  // ==================== USER APIs ====================
  /** Lấy danh sách voucher khả dụng cho user */
  getAvailableVouchers() {
    return this.http.get(`${this.apiUrl}/available`);
  }
  /** Validate mã voucher và tính discount */
  validateVoucher(code, orderAmount) {
    return this.http.post(`${this.apiUrl}/validate`, {
      code,
      orderAmount
    });
  }
  // ==================== ADMIN APIs ====================
  getAdminHeaders() {
    const token = localStorage.getItem("adminToken");
    return new HttpHeaders().set("Authorization", `Bearer ${token}`);
  }
  /** Lấy danh sách voucher (Admin) */
  getAll(query = {}) {
    return this.http.get(`${this.apiUrl}/admin/list`, {
      params: query,
      headers: this.getAdminHeaders()
    });
  }
  /** Lấy chi tiết voucher (Admin) */
  getOne(id) {
    return this.http.get(`${this.apiUrl}/admin/${id}`, {
      headers: this.getAdminHeaders()
    });
  }
  /** Tạo voucher mới (Admin) */
  create(data) {
    return this.http.post(this.apiUrl, data, {
      headers: this.getAdminHeaders()
    });
  }
  /** Cập nhật voucher (Admin) */
  update(id, data) {
    return this.http.put(`${this.apiUrl}/admin/${id}`, data, {
      headers: this.getAdminHeaders()
    });
  }
  /** Xóa voucher (Admin) */
  delete(id) {
    return this.http.delete(`${this.apiUrl}/admin/${id}`, {
      headers: this.getAdminHeaders()
    });
  }
  static {
    this.\u0275fac = function VoucherService_Factory(t) {
      return new (t || _VoucherService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VoucherService, factory: _VoucherService.\u0275fac, providedIn: "root" });
  }
};

export {
  VoucherService
};
//# sourceMappingURL=chunk-LSWN7YRE.js.map
