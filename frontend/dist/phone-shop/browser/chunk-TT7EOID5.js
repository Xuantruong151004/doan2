import {
  CategoryService
} from "./chunk-7RBMFRGA.js";
import {
  ProductService
} from "./chunk-ZL7SLYSM.js";
import {
  CartService
} from "./chunk-KNDUBQVP.js";
import "./chunk-CYCM4AK6.js";
import {
  RouterLink
} from "./chunk-P4B6ZKFU.js";
import "./chunk-BMKVMGER.js";
import {
  signal,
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
  ɵɵpureFunction0,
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

// src/app/features/home/home.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = () => ["/products"];
var _c1 = (a0) => ({ categoryId: a0 });
var _c2 = (a0) => ["/products", a0];
function HomeComponent_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 13)(1, "div", 23);
    \u0275\u0275text(2, "\u{1F4F1}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const category_r1 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c0))("queryParams", \u0275\u0275pureFunction1(4, _c1, category_r1.id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(category_r1.name);
  }
}
function HomeComponent_For_35_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Gi\u1EA3m ", ctx_r3.getDiscountPercent(product_r3), "%");
  }
}
function HomeComponent_For_35_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.formatPrice(product_r3.price));
  }
}
function HomeComponent_For_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "a", 24);
    \u0275\u0275template(2, HomeComponent_For_35_Conditional_2_Template, 2, 1, "span", 25);
    \u0275\u0275element(3, "img", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 27)(5, "span", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 29);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 30)(10, "span", 31);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, HomeComponent_For_35_Conditional_12_Template, 2, 1, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 33);
    \u0275\u0275listener("click", function HomeComponent_For_35_Template_button_click_13_listener() {
      const product_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addToCart(product_r3));
    });
    \u0275\u0275elementStart(14, "span", 8);
    \u0275\u0275text(15, "add_shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16, " Th\xEAm v\xE0o gi\u1ECF ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c2, product_r3.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(2, product_r3.salePrice ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("src", product_r3.imageUrl || "https://via.placeholder.com/300x300?text=" + product_r3.name, \u0275\u0275sanitizeUrl)("alt", product_r3.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r3.brand);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(11, _c2, product_r3.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r3.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.formatPrice(product_r3.salePrice || product_r3.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(12, product_r3.salePrice ? 12 : -1);
  }
}
var HomeComponent = class _HomeComponent {
  constructor(productService, categoryService, cartService) {
    this.productService = productService;
    this.categoryService = categoryService;
    this.cartService = cartService;
    this.featuredProducts = signal([]);
    this.categories = signal([]);
  }
  ngOnInit() {
    this.loadFeaturedProducts();
    this.loadCategories();
  }
  loadFeaturedProducts() {
    this.productService.getFeaturedProducts(8).subscribe({
      next: (products) => this.featuredProducts.set(products),
      error: (err) => console.error("Failed to load products", err)
    });
  }
  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err) => console.error("Failed to load categories", err)
    });
  }
  addToCart(product) {
    if (!this.cartService.addToCart(product, 1)) {
      alert("Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 th\xEAm s\u1EA3n ph\u1EA9m v\xE0o gi\u1ECF h\xE0ng");
    }
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  getDiscountPercent(product) {
    if (!product.salePrice)
      return 0;
    return Math.round((1 - product.salePrice / product.price) * 100);
  }
  static {
    this.\u0275fac = function HomeComponent_Factory(t) {
      return new (t || _HomeComponent)(\u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(CategoryService), \u0275\u0275directiveInject(CartService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 67, vars: 0, consts: [[1, "hero"], [1, "container"], [1, "hero-content"], [1, "hero-title"], [1, "highlight"], [1, "hero-subtitle"], [1, "hero-actions"], ["routerLink", "/products", 1, "btn", "btn-primary", "btn-lg"], [1, "material-icons"], [1, "hero-decoration"], [1, "section", "categories-section"], [1, "section-title"], [1, "categories-grid"], [1, "category-card", 3, "routerLink", "queryParams"], [1, "section", "products-section"], [1, "section-header"], ["routerLink", "/products", 1, "view-all"], [1, "product-grid"], [1, "product-card"], [1, "section", "features-section"], [1, "features-grid"], [1, "feature-card"], [1, "feature-icon"], [1, "category-icon"], [1, "image-wrapper", 3, "routerLink"], [1, "badge"], [3, "src", "alt"], [1, "content"], [1, "brand"], [1, "name", 3, "routerLink"], [1, "price-wrapper"], [1, "price"], [1, "original-price"], [1, "btn", "btn-primary", "btn-sm", "mt-2", 3, "click"]], template: function HomeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h1", 3)(4, "span", 4);
        \u0275\u0275text(5, "\u0110i\u1EC7n tho\u1EA1i");
        \u0275\u0275elementEnd();
        \u0275\u0275text(6, " ch\xEDnh h\xE3ng ");
        \u0275\u0275element(7, "br");
        \u0275\u0275text(8, "Gi\xE1 t\u1ED1t nh\u1EA5t ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10, " Kh\xE1m ph\xE1 b\u1ED9 s\u01B0u t\u1EADp \u0111i\u1EC7n tho\u1EA1i m\u1EDBi nh\u1EA5t v\u1EDBi \u01B0u \u0111\xE3i l\xEAn \u0111\u1EBFn 30% ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 6)(12, "a", 7);
        \u0275\u0275text(13, " Xem s\u1EA3n ph\u1EA9m ");
        \u0275\u0275elementStart(14, "span", 8);
        \u0275\u0275text(15, "arrow_forward");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275element(16, "div", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "section", 10)(18, "div", 1)(19, "h2", 11);
        \u0275\u0275text(20, "Danh m\u1EE5c s\u1EA3n ph\u1EA9m");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 12);
        \u0275\u0275repeaterCreate(22, HomeComponent_For_23_Template, 5, 6, "a", 13, _forTrack0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(24, "section", 14)(25, "div", 1)(26, "div", 15)(27, "h2", 11);
        \u0275\u0275text(28, "S\u1EA3n ph\u1EA9m n\u1ED5i b\u1EADt");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "a", 16);
        \u0275\u0275text(30, " Xem t\u1EA5t c\u1EA3 ");
        \u0275\u0275elementStart(31, "span", 8);
        \u0275\u0275text(32, "arrow_forward");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(33, "div", 17);
        \u0275\u0275repeaterCreate(34, HomeComponent_For_35_Template, 17, 13, "div", 18, _forTrack0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(36, "section", 19)(37, "div", 1)(38, "div", 20)(39, "div", 21)(40, "span", 22);
        \u0275\u0275text(41, "\u{1F69A}");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "h3");
        \u0275\u0275text(43, "Mi\u1EC5n ph\xED v\u1EADn chuy\u1EC3n");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "p");
        \u0275\u0275text(45, "Cho \u0111\u01A1n h\xE0ng tr\xEAn 500k");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(46, "div", 21)(47, "span", 22);
        \u0275\u0275text(48, "\u{1F504}");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "h3");
        \u0275\u0275text(50, "\u0110\u1ED5i tr\u1EA3 d\u1EC5 d\xE0ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(51, "p");
        \u0275\u0275text(52, "Trong v\xF2ng 30 ng\xE0y");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(53, "div", 21)(54, "span", 22);
        \u0275\u0275text(55, "\u{1F6E1}\uFE0F");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "h3");
        \u0275\u0275text(57, "B\u1EA3o h\xE0nh ch\xEDnh h\xE3ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "p");
        \u0275\u0275text(59, "12 th\xE1ng b\u1EA3o h\xE0nh");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(60, "div", 21)(61, "span", 22);
        \u0275\u0275text(62, "\u{1F4AC}");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "h3");
        \u0275\u0275text(64, "H\u1ED7 tr\u1EE3 24/7");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(65, "p");
        \u0275\u0275text(66, "Hotline: 1900 1234");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(22);
        \u0275\u0275repeater(ctx.categories());
        \u0275\u0275advance(12);
        \u0275\u0275repeater(ctx.featuredProducts());
      }
    }, dependencies: [RouterLink], styles: ["\n\n.hero[_ngcontent-%COMP%] {\n  position: relative;\n  background:\n    linear-gradient(\n      135deg,\n      #1e3a8a 0%,\n      #3b82f6 100%);\n  color: white;\n  padding: 100px 0;\n  overflow: hidden;\n}\n.hero-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  max-width: 600px;\n}\n.hero-title[_ngcontent-%COMP%] {\n  font-size: 48px;\n  font-weight: 700;\n  line-height: 1.2;\n  margin-bottom: 20px;\n}\n.highlight[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #fbbf24 0%,\n      #f59e0b 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.hero-subtitle[_ngcontent-%COMP%] {\n  font-size: 18px;\n  opacity: 0.9;\n  margin-bottom: 30px;\n}\n.hero-decoration[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -50%;\n  right: -10%;\n  width: 600px;\n  height: 600px;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50%;\n}\n.section-title[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  margin-bottom: 30px;\n}\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 30px;\n}\n.section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n.view-all[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  color: var(--primary);\n  font-weight: 600;\n}\n.categories-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  gap: 20px;\n}\n.category-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 30px 20px;\n  background: white;\n  border-radius: var(--border-radius);\n  box-shadow: var(--shadow);\n  text-decoration: none;\n  color: var(--text-primary);\n  transition: var(--transition);\n}\n.category-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-lg);\n}\n.category-icon[_ngcontent-%COMP%] {\n  font-size: 40px;\n  margin-bottom: 12px;\n}\n.category-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n}\n.features-section[_ngcontent-%COMP%] {\n  background: white;\n}\n.features-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 30px;\n}\n.feature-card[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 30px;\n}\n.feature-icon[_ngcontent-%COMP%] {\n  font-size: 40px;\n  margin-bottom: 16px;\n  display: block;\n}\n.feature-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  margin-bottom: 8px;\n}\n.feature-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 14px;\n}\n@media (max-width: 768px) {\n  .hero-title[_ngcontent-%COMP%] {\n    font-size: 32px;\n  }\n  .features-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n/*# sourceMappingURL=home.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src\\app\\features\\home\\home.component.ts", lineNumber: 268 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-TT7EOID5.js.map
