import {
  WishlistService
} from "./chunk-Y6LLBFIY.js";
import {
  CartService
} from "./chunk-KNDUBQVP.js";
import {
  AuthService
} from "./chunk-CYCM4AK6.js";
import {
  RouterLink
} from "./chunk-P4B6ZKFU.js";
import "./chunk-BMKVMGER.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-UKAQQTWP.js";
import "./chunk-GLLL6ZVE.js";

// src/app/features/wishlist/wishlist.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = (a0) => ["/products", a0];
function WishlistComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 3);
    \u0275\u0275text(2, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 xem danh s\xE1ch y\xEAu th\xEDch c\u1EE7a b\u1EA1n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 6);
    \u0275\u0275text(6, "\u0110\u0103ng nh\u1EADp ngay");
    \u0275\u0275elementEnd()();
  }
}
function WishlistComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "span", 3);
    \u0275\u0275text(2, "favorite_border");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "Danh s\xE1ch y\xEAu th\xEDch tr\u1ED1ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Th\xEAm s\u1EA3n ph\u1EA9m y\xEAu th\xEDch \u0111\u1EC3 theo d\xF5i v\xE0 mua sau");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 8);
    \u0275\u0275text(8, "Kh\xE1m ph\xE1 s\u1EA3n ph\u1EA9m");
    \u0275\u0275elementEnd()();
  }
}
function WishlistComponent_Conditional_11_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Gi\u1EA3m ", ctx_r1.getDiscount(item_r3.product), "%");
  }
}
function WishlistComponent_Conditional_11_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.product.storage);
  }
}
function WishlistComponent_Conditional_11_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", item_r3.product.ram, " RAM");
  }
}
function WishlistComponent_Conditional_11_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.product.color);
  }
}
function WishlistComponent_Conditional_11_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(item_r3.product.price));
  }
}
function WishlistComponent_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 13)(2, "a", 14)(3, "img", 15);
    \u0275\u0275listener("error", function WishlistComponent_Conditional_11_For_2_Template_img_error_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onImgError($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(4, WishlistComponent_Conditional_11_For_2_Conditional_4_Template, 2, 1, "span", 16);
    \u0275\u0275elementStart(5, "button", 17);
    \u0275\u0275listener("click", function WishlistComponent_Conditional_11_For_2_Template_button_click_5_listener() {
      const item_r3 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeFromWishlist(item_r3.product.id));
    });
    \u0275\u0275elementStart(6, "span", 3);
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 18)(9, "span", 19);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "a", 20);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 21);
    \u0275\u0275template(14, WishlistComponent_Conditional_11_For_2_Conditional_14_Template, 2, 1, "span", 22)(15, WishlistComponent_Conditional_11_For_2_Conditional_15_Template, 2, 1, "span", 22)(16, WishlistComponent_Conditional_11_For_2_Conditional_16_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 23)(18, "span", 24);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, WishlistComponent_Conditional_11_For_2_Conditional_20_Template, 2, 1, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 26)(22, "button", 27);
    \u0275\u0275listener("click", function WishlistComponent_Conditional_11_For_2_Template_button_click_22_listener() {
      const item_r3 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addToCart(item_r3.product));
    });
    \u0275\u0275elementStart(23, "span", 3);
    \u0275\u0275text(24, "add_shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "a", 28)(27, "span", 3);
    \u0275\u0275text(28, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275text(29, " Xem ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(15, _c0, item_r3.product.slug));
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r3.product.imageUrl || "https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image", \u0275\u0275sanitizeUrl)("alt", item_r3.product.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(4, item_r3.product.salePrice ? 4 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(item_r3.product.brand);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(17, _c0, item_r3.product.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.product.name);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(14, item_r3.product.storage ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(15, item_r3.product.ram ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(16, item_r3.product.color ? 16 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(item_r3.product.salePrice || item_r3.product.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(20, item_r3.product.salePrice ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", item_r3.product.stockQuantity === 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r3.product.stockQuantity === 0 ? "H\u1EBFt h\xE0ng" : "Th\xEAm v\xE0o gi\u1ECF", " ");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(19, _c0, item_r3.product.slug));
  }
}
function WishlistComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, WishlistComponent_Conditional_11_For_2_Template, 30, 21, "div", 10, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11)(4, "a", 12)(5, "span", 3);
    \u0275\u0275text(6, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Ti\u1EBFp t\u1EE5c mua s\u1EAFm ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.wishlistService.items());
  }
}
var WishlistComponent = class _WishlistComponent {
  constructor(wishlistService, authService, cartService) {
    this.wishlistService = wishlistService;
    this.authService = authService;
    this.cartService = cartService;
  }
  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.wishlistService.loadWishlist();
    }
  }
  removeFromWishlist(productId) {
    this.wishlistService.remove(productId).subscribe();
  }
  addToCart(product) {
    if (!this.cartService.addToCart(product, 1)) {
      alert("Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 th\xEAm v\xE0o gi\u1ECF h\xE0ng");
    }
  }
  getDiscount(product) {
    if (!product.salePrice)
      return 0;
    return Math.round((1 - product.salePrice / product.price) * 100);
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  onImgError(event) {
    event.target.src = "https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image";
  }
  static {
    this.\u0275fac = function WishlistComponent_Factory(t) {
      return new (t || _WishlistComponent)(\u0275\u0275directiveInject(WishlistService), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(CartService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WishlistComponent, selectors: [["app-wishlist"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 2, consts: [[1, "wishlist-page"], [1, "container"], [1, "page-header"], [1, "material-icons"], [1, "count-badge"], [1, "login-prompt"], ["routerLink", "/login", 1, "btn", "btn-primary"], [1, "empty-state"], ["routerLink", "/products", 1, "btn", "btn-primary"], [1, "wishlist-grid"], [1, "product-card"], [1, "wishlist-footer"], ["routerLink", "/products", 1, "btn", "btn-secondary"], [1, "card-image"], [3, "routerLink"], [3, "error", "src", "alt"], [1, "badge"], ["title", "X\xF3a kh\u1ECFi y\xEAu th\xEDch", 1, "remove-btn", 3, "click"], [1, "card-body"], [1, "brand"], [1, "product-name", 3, "routerLink"], [1, "specs-row"], [1, "spec"], [1, "price-row"], [1, "price"], [1, "original-price"], [1, "card-actions"], [1, "btn", "btn-primary", "btn-sm", 3, "click", "disabled"], [1, "btn", "btn-secondary", "btn-sm", 3, "routerLink"]], template: function WishlistComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h1")(4, "span", 3);
        \u0275\u0275text(5, "favorite");
        \u0275\u0275elementEnd();
        \u0275\u0275text(6, " Danh s\xE1ch y\xEAu th\xEDch ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "span", 4);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, WishlistComponent_Conditional_9_Template, 7, 0, "div", 5)(10, WishlistComponent_Conditional_10_Template, 9, 0)(11, WishlistComponent_Conditional_11_Template, 8, 0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1("", ctx.wishlistService.count(), " s\u1EA3n ph\u1EA9m");
        \u0275\u0275advance();
        \u0275\u0275conditional(9, !ctx.authService.isLoggedIn() ? 9 : ctx.wishlistService.count() === 0 ? 10 : 11);
      }
    }, dependencies: [RouterLink], styles: ["\n\n.wishlist-page[_ngcontent-%COMP%] {\n  padding: 40px 0 60px;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 40px;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 32px;\n  font-weight: 700;\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 36px;\n  color: #ef4444;\n}\n.count-badge[_ngcontent-%COMP%] {\n  background: #fff1f2;\n  color: #ef4444;\n  padding: 6px 16px;\n  border-radius: 20px;\n  font-weight: 600;\n  font-size: 14px;\n}\n.login-prompt[_ngcontent-%COMP%], .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 80px 20px;\n  background: white;\n  border-radius: 16px;\n}\n.login-prompt[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%], .empty-state[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 80px;\n  color: var(--text-light);\n  margin-bottom: 20px;\n}\n.login-prompt[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-bottom: 24px;\n  font-size: 16px;\n}\n.empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  margin-bottom: 12px;\n}\n.wishlist-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 24px;\n}\n.product-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.product-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);\n}\n.card-image[_ngcontent-%COMP%] {\n  position: relative;\n  height: 220px;\n  background: #f8fafc;\n  overflow: hidden;\n}\n.card-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: 16px;\n  transition: transform 0.3s;\n}\n.product-card[_ngcontent-%COMP%]:hover   .card-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n}\n.badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  background: #ef4444;\n  color: white;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.remove-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.9);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--text-secondary);\n  transition: all 0.2s;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);\n}\n.remove-btn[_ngcontent-%COMP%]:hover {\n  background: #ef4444;\n  color: white;\n}\n.remove-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.brand[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-light);\n  text-transform: uppercase;\n  letter-spacing: 1px;\n  display: block;\n  margin-bottom: 4px;\n}\n.product-name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--text-primary);\n  display: block;\n  margin-bottom: 10px;\n  line-height: 1.4;\n}\n.product-name[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n}\n.specs-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n.spec[_ngcontent-%COMP%] {\n  background: var(--bg-secondary);\n  color: var(--text-secondary);\n  padding: 3px 8px;\n  border-radius: 4px;\n  font-size: 11px;\n  font-weight: 500;\n}\n.price-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  margin-bottom: 16px;\n}\n.price[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--danger);\n}\n.original-price[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-light);\n  text-decoration: line-through;\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.card-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  font-size: 13px;\n}\n.card-actions[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.wishlist-footer[_ngcontent-%COMP%] {\n  margin-top: 40px;\n  display: flex;\n  justify-content: center;\n}\n@media (max-width: 768px) {\n  .wishlist-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n  }\n}\n/*# sourceMappingURL=wishlist.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WishlistComponent, { className: "WishlistComponent", filePath: "src\\app\\features\\wishlist\\wishlist.component.ts", lineNumber: 323 });
})();
export {
  WishlistComponent
};
//# sourceMappingURL=chunk-3VU73LWO.js.map
