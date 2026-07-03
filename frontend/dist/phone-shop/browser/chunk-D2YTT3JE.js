import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  computed,
  signal,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-UKAQQTWP.js";

// src/app/core/services/compare.service.ts
var CompareService = class _CompareService {
  addToCompare(product) {
    const list = this._compareList();
    if (list.length >= 4)
      return false;
    if (list.some((p) => p.id === product.id))
      return false;
    this._compareList.update((l) => [...l, product]);
    return true;
  }
  removeFromCompare(productId) {
    this._compareList.update((l) => l.filter((p) => p.id !== productId));
  }
  isInCompare(productId) {
    return this._compareList().some((p) => p.id === productId);
  }
  clearCompare() {
    this._compareList.set([]);
  }
  getComparison(productIds) {
    return this.http.post(this.apiUrl, { productIds });
  }
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/compare`;
    this._compareList = signal([]);
    this.compareList = computed(() => this._compareList());
    this.count = computed(() => this._compareList().length);
  }
  static {
    this.\u0275fac = function CompareService_Factory(t) {
      return new (t || _CompareService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CompareService, factory: _CompareService.\u0275fac, providedIn: "root" });
  }
};

export {
  CompareService
};
//# sourceMappingURL=chunk-D2YTT3JE.js.map
