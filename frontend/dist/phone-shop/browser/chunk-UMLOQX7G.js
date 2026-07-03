import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-UKAQQTWP.js";

// src/app/core/services/order.service.ts
var OrderService = class _OrderService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/orders`;
  }
  createOrder(orderData) {
    return this.http.post(this.apiUrl, orderData);
  }
  getMyOrders() {
    return this.http.get(`${this.apiUrl}/my-orders`);
  }
  getOrder(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  cancelOrder(id) {
    return this.http.patch(`${this.apiUrl}/${id}/cancel`, {});
  }
  // Admin methods
  getAllOrders(query = {}) {
    return this.http.get(this.apiUrl, { params: query });
  }
  updateOrderStatus(id, status, adminNotes) {
    return this.http.patch(`${this.apiUrl}/${id}/status`, { status, adminNotes });
  }
  triggerAutoProgress() {
    return this.http.post(`${this.apiUrl}/trigger-auto-progress`, {});
  }
  progressAllNow() {
    return this.http.post(`${this.apiUrl}/progress-all-now`, {});
  }
  static {
    this.\u0275fac = function OrderService_Factory(t) {
      return new (t || _OrderService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OrderService, factory: _OrderService.\u0275fac, providedIn: "root" });
  }
};

export {
  OrderService
};
//# sourceMappingURL=chunk-UMLOQX7G.js.map
