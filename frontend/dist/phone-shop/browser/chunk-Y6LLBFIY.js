import {
  AuthService
} from "./chunk-CYCM4AK6.js";
import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  catchError,
  computed,
  of,
  signal,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-UKAQQTWP.js";

// src/app/core/services/wishlist.service.ts
var WishlistService = class _WishlistService {
  constructor(http, authService) {
    this.http = http;
    this.authService = authService;
    this.apiUrl = `${environment.apiUrl}/wishlist`;
    this._items = signal([]);
    this._wishlistIds = signal(/* @__PURE__ */ new Set());
    this.items = computed(() => this._items());
    this.count = computed(() => this._items().length);
    if (this.authService.isLoggedIn()) {
      this.loadWishlist();
    }
  }
  loadWishlist() {
    if (!this.authService.isLoggedIn())
      return;
    this.http.get(`${this.apiUrl}?limit=100`).pipe(catchError(() => of({ data: [] }))).subscribe((res) => {
      this._items.set(res.data);
      this._wishlistIds.set(new Set(res.data.map((w) => w.product.id)));
    });
  }
  isInWishlist(productId) {
    return this._wishlistIds().has(productId);
  }
  toggle(productId) {
    return this.http.post(`${this.apiUrl}/toggle`, { productId }).pipe(tap((res) => {
      if (res.isInWishlist) {
        this._wishlistIds.update((s) => /* @__PURE__ */ new Set([...s, productId]));
      } else {
        this._wishlistIds.update((s) => {
          const n = new Set(s);
          n.delete(productId);
          return n;
        });
      }
      this.loadWishlist();
    }));
  }
  remove(productId) {
    return this.http.delete(`${this.apiUrl}/${productId}`).pipe(tap(() => {
      this._items.update((list) => list.filter((w) => w.product.id !== productId));
      this._wishlistIds.update((s) => {
        const n = new Set(s);
        n.delete(productId);
        return n;
      });
    }));
  }
  static {
    this.\u0275fac = function WishlistService_Factory(t) {
      return new (t || _WishlistService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthService));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WishlistService, factory: _WishlistService.\u0275fac, providedIn: "root" });
  }
};

export {
  WishlistService
};
//# sourceMappingURL=chunk-Y6LLBFIY.js.map
