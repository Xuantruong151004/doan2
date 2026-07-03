import {
  CartService
} from "./chunk-KNDUBQVP.js";
import "./chunk-CYCM4AK6.js";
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
  ɵɵelement,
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

// src/app/features/cart/cart.component.ts
var _forTrack0 = ($index, $item) => $item.product.id;
var _c0 = (a0) => ["/products", a0];
function CartComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "span", 3);
    \u0275\u0275text(2, "shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Gi\u1ECF h\xE0ng tr\u1ED1ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 4);
    \u0275\u0275text(6, "Ti\u1EBFp t\u1EE5c mua s\u1EAFm");
    \u0275\u0275elementEnd()();
  }
}
function CartComponent_Conditional_5_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "img", 14);
    \u0275\u0275elementStart(2, "div", 15)(3, "a", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 18);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 19)(10, "button", 20);
    \u0275\u0275listener("click", function CartComponent_Conditional_5_For_3_Template_button_click_10_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateQuantity(item_r2.product.id, item_r2.quantity - 1));
    });
    \u0275\u0275text(11, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 20);
    \u0275\u0275listener("click", function CartComponent_Conditional_5_For_3_Template_button_click_14_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateQuantity(item_r2.product.id, item_r2.quantity + 1));
    });
    \u0275\u0275text(15, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 21);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 22);
    \u0275\u0275listener("click", function CartComponent_Conditional_5_For_3_Template_button_click_18_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.removeItem(item_r2.product.id));
    });
    \u0275\u0275elementStart(19, "span", 3);
    \u0275\u0275text(20, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r2.product.imageUrl || "https://via.placeholder.com/100x100", \u0275\u0275sanitizeUrl)("alt", item_r2.product.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(8, _c0, item_r2.product.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r2.product.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.product.brand);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(item_r2.product.salePrice || item_r2.product.price));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r2.quantity);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatPrice((item_r2.product.salePrice || item_r2.product.price) * item_r2.quantity), " ");
  }
}
function CartComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 6);
    \u0275\u0275repeaterCreate(2, CartComponent_Conditional_5_For_3_Template, 21, 10, "div", 7, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 8)(5, "h3");
    \u0275\u0275text(6, "T\xF3m t\u1EAFt \u0111\u01A1n h\xE0ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 9)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 9)(13, "span");
    \u0275\u0275text(14, "Ph\xED v\u1EADn chuy\u1EC3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Mi\u1EC5n ph\xED");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 10)(18, "span");
    \u0275\u0275text(19, "T\u1ED5ng c\u1ED9ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 11);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "a", 12);
    \u0275\u0275text(23, " Ti\u1EBFn h\xE0nh thanh to\xE1n ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "a", 13);
    \u0275\u0275text(25, " \u2190 Ti\u1EBFp t\u1EE5c mua s\u1EAFm ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.cartService.cartItems());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("T\u1EA1m t\xEDnh (", ctx_r2.cartService.itemCount(), " s\u1EA3n ph\u1EA9m)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(ctx_r2.cartService.subtotal()));
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(ctx_r2.cartService.subtotal()));
  }
}
var CartComponent = class _CartComponent {
  constructor(cartService) {
    this.cartService = cartService;
  }
  updateQuantity(productId, quantity) {
    this.cartService.updateQuantity(productId, quantity);
  }
  removeItem(productId) {
    this.cartService.removeFromCart(productId);
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  static {
    this.\u0275fac = function CartComponent_Factory(t) {
      return new (t || _CartComponent)(\u0275\u0275directiveInject(CartService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartComponent, selectors: [["app-cart"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 1, consts: [[1, "cart-page"], [1, "container"], [1, "empty-cart"], [1, "material-icons"], ["routerLink", "/products", 1, "btn", "btn-primary"], [1, "cart-layout"], [1, "cart-items"], [1, "cart-item"], [1, "cart-summary"], [1, "summary-row"], [1, "summary-row", "total"], [1, "total-price"], ["routerLink", "/checkout", 1, "btn", "btn-primary", "btn-lg"], ["routerLink", "/products", 1, "continue-shopping"], [1, "item-image", 3, "src", "alt"], [1, "item-info"], [1, "item-name", 3, "routerLink"], [1, "item-brand"], [1, "item-price"], [1, "item-quantity"], [3, "click"], [1, "item-subtotal"], [1, "remove-btn", 3, "click"]], template: function CartComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1");
        \u0275\u0275text(3, "Gi\u1ECF h\xE0ng");
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, CartComponent_Conditional_4_Template, 7, 0, "div", 2)(5, CartComponent_Conditional_5_Template, 26, 3);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275conditional(4, ctx.cartService.cartItems().length === 0 ? 4 : 5);
      }
    }, dependencies: [RouterLink], styles: ["\n\n.cart-page[_ngcontent-%COMP%] {\n  padding: 40px 0;\n}\n.cart-page[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 700;\n  margin-bottom: 30px;\n}\n.empty-cart[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 80px 20px;\n  background: white;\n  border-radius: var(--border-radius);\n}\n.empty-cart[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 80px;\n  color: var(--text-light);\n  margin-bottom: 16px;\n}\n.empty-cart[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--text-secondary);\n  margin-bottom: 24px;\n}\n.cart-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 30px;\n}\n.cart-items[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: var(--border-radius);\n  padding: 20px;\n}\n.cart-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  padding: 20px 0;\n  border-bottom: 1px solid var(--border-color);\n}\n.cart-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.item-image[_ngcontent-%COMP%] {\n  width: 100px;\n  height: 100px;\n  object-fit: cover;\n  border-radius: var(--border-radius-sm);\n}\n.item-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.item-name[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin-bottom: 4px;\n}\n.item-brand[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  color: var(--text-light);\n  margin-bottom: 8px;\n}\n.item-price[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--danger);\n}\n.item-quantity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border: 1px solid var(--border-color);\n  border-radius: var(--border-radius-sm);\n}\n.item-quantity[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  background: none;\n  font-size: 18px;\n  cursor: pointer;\n}\n.item-quantity[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 40px;\n  text-align: center;\n  font-weight: 600;\n}\n.item-subtotal[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 16px;\n  min-width: 120px;\n  text-align: right;\n}\n.remove-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--text-light);\n  cursor: pointer;\n  padding: 8px;\n}\n.remove-btn[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n}\n.cart-summary[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: var(--border-radius);\n  padding: 24px;\n  height: fit-content;\n  position: sticky;\n  top: 90px;\n}\n.cart-summary[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin-bottom: 20px;\n}\n.summary-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border-color);\n}\n.summary-row.total[_ngcontent-%COMP%] {\n  border-bottom: none;\n  padding-top: 16px;\n  font-size: 18px;\n  font-weight: 600;\n}\n.total-price[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.cart-summary[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 20px;\n}\n.continue-shopping[_ngcontent-%COMP%] {\n  display: block;\n  text-align: center;\n  margin-top: 16px;\n  color: var(--text-secondary);\n}\n@media (max-width: 768px) {\n  .cart-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .cart-item[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n/*# sourceMappingURL=cart.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartComponent, { className: "CartComponent", filePath: "src\\app\\features\\cart\\cart.component.ts", lineNumber: 257 });
})();
export {
  CartComponent
};
//# sourceMappingURL=chunk-CV6H5DWP.js.map
