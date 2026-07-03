import {
  AuthService
} from "./chunk-CYCM4AK6.js";
import {
  Injector,
  computed,
  effect,
  runInInjectionContext,
  signal,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-UKAQQTWP.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-GLLL6ZVE.js";

// src/app/core/services/cart.service.ts
var CartService = class _CartService {
  constructor(authService, injector) {
    this.authService = authService;
    this.injector = injector;
    this.items = signal([]);
    this.cartItems = computed(() => this.items());
    this.itemCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
    this.subtotal = computed(() => (
      // Tổng tiền
      this.items().reduce((sum, item) => {
        const price = item.product.salePrice || item.product.price;
        return sum + price * item.quantity;
      }, 0)
    ));
    this.buyNowItem = signal(null);
    this.buyNowMode = computed(() => this.buyNowItem() !== null);
    this.getBuyNowItem = computed(() => this.buyNowItem());
    this.buyNowSubtotal = computed(() => {
      const item = this.buyNowItem();
      if (!item)
        return 0;
      const price = item.product.salePrice || item.product.price;
      return price * item.quantity;
    });
    runInInjectionContext(this.injector, () => {
      effect(() => {
        const isLoggedIn = this.authService.isLoggedIn();
        isLoggedIn ? this.loadFromStorage() : this.items.set([]);
      }, { allowSignalWrites: true });
    });
    runInInjectionContext(this.injector, () => {
      effect(() => {
        const currentItems = this.items();
        const storageKey = this.getStorageKey();
        if (storageKey && currentItems.length >= 0) {
          localStorage.setItem(storageKey, JSON.stringify(currentItems));
        }
      });
    });
  }
  getStorageKey() {
    const user = this.authService.user();
    return user ? `cart_${user.id}` : "";
  }
  loadFromStorage() {
    const storageKey = this.getStorageKey();
    if (!storageKey) {
      this.items.set([]);
      return;
    }
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        this.items.set(JSON.parse(stored));
      } catch {
        this.items.set([]);
      }
    } else {
      this.items.set([]);
    }
  }
  // Thêm SP vào giỏ (tăng SL nếu đã có)
  addToCart(product, quantity = 1) {
    if (!this.authService.isLoggedIn())
      return false;
    const currentItems = this.items();
    const existingIndex = currentItems.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const updated = [...currentItems];
      updated[existingIndex] = __spreadProps(__spreadValues({}, updated[existingIndex]), { quantity: updated[existingIndex].quantity + quantity });
      this.items.set(updated);
    } else {
      this.items.set([...currentItems, { product, quantity }]);
    }
    return true;
  }
  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    const updated = this.items().map((item) => item.product.id === productId ? __spreadProps(__spreadValues({}, item), { quantity }) : item);
    this.items.set(updated);
  }
  removeFromCart(productId) {
    this.items.set(this.items().filter((item) => item.product.id !== productId));
  }
  clearCart() {
    this.items.set([]);
  }
  // Xóa giỏ hàng
  isInCart(productId) {
    return this.items().some((item) => item.product.id === productId);
  }
  getItemQuantity(productId) {
    const item = this.items().find((item2) => item2.product.id === productId);
    return item?.quantity || 0;
  }
  isLoggedIn() {
    return this.authService.isLoggedIn();
  }
  // Mua ngay
  setBuyNowItem(product, quantity = 1) {
    if (!this.authService.isLoggedIn())
      return false;
    this.buyNowItem.set({ product, quantity });
    return true;
  }
  clearBuyNowItem() {
    this.buyNowItem.set(null);
  }
  static {
    this.\u0275fac = function CartService_Factory(t) {
      return new (t || _CartService)(\u0275\u0275inject(AuthService), \u0275\u0275inject(Injector));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CartService, factory: _CartService.\u0275fac, providedIn: "root" });
  }
};

export {
  CartService
};
//# sourceMappingURL=chunk-KNDUBQVP.js.map
