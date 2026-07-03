import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-UKAQQTWP.js";

// src/app/core/services/category.service.ts
var CategoryService = class _CategoryService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/categories`;
  }
  getCategories() {
    return this.http.get(this.apiUrl);
  }
  getCategoriesTree() {
    return this.http.get(`${this.apiUrl}/tree`);
  }
  getCategory(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  // Admin methods
  createCategory(category) {
    return this.http.post(this.apiUrl, category);
  }
  updateCategory(id, category) {
    return this.http.patch(`${this.apiUrl}/${id}`, category);
  }
  deleteCategory(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static {
    this.\u0275fac = function CategoryService_Factory(t) {
      return new (t || _CategoryService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CategoryService, factory: _CategoryService.\u0275fac, providedIn: "root" });
  }
};

export {
  CategoryService
};
//# sourceMappingURL=chunk-7RBMFRGA.js.map
