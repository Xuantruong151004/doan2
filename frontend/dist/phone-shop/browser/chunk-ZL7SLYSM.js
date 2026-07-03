import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  HttpParams,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-UKAQQTWP.js";

// src/app/core/services/product.service.ts
var ProductService = class _ProductService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/products`;
  }
  getProducts(query = {}) {
    let params = new HttpParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== void 0 && value !== null) {
        params = params.set(key, value.toString());
      }
    });
    return this.http.get(this.apiUrl, { params });
  }
  getProduct(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  getProductBySlug(slug) {
    return this.http.get(`${this.apiUrl}/slug/${slug}`);
  }
  getFeaturedProducts(limit = 8) {
    return this.http.get(`${this.apiUrl}/featured`, {
      params: { limit: limit.toString() }
    });
  }
  // Admin methods
  createProduct(product) {
    return this.http.post(this.apiUrl, product);
  }
  updateProduct(id, product) {
    return this.http.patch(`${this.apiUrl}/${id}`, product);
  }
  deleteProduct(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static {
    this.\u0275fac = function ProductService_Factory(t) {
      return new (t || _ProductService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProductService, factory: _ProductService.\u0275fac, providedIn: "root" });
  }
};

export {
  ProductService
};
//# sourceMappingURL=chunk-ZL7SLYSM.js.map
