import {
  CompareService
} from "./chunk-D2YTT3JE.js";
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

// src/app/features/compare/compare.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.specName;
var _c0 = (a0) => ["/products", a0];
function CompareComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function CompareComponent_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearAll());
    });
    \u0275\u0275elementStart(1, "span", 3);
    \u0275\u0275text(2, "clear_all");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " X\xF3a t\u1EA5t c\u1EA3 ");
    \u0275\u0275elementEnd();
  }
}
function CompareComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 3);
    \u0275\u0275text(2, "compare_arrows");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "Th\xEAm s\u1EA3n ph\u1EA9m \u0111\u1EC3 so s\xE1nh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "H\xE3y th\xEAm \xEDt nh\u1EA5t 2 s\u1EA3n ph\u1EA9m (t\u1ED1i \u0111a 4) v\xE0o danh s\xE1ch so s\xE1nh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 7)(8, "span", 3);
    \u0275\u0275text(9, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, " Th\xEAm s\u1EA3n ph\u1EA9m ");
    \u0275\u0275elementEnd()();
  }
}
function CompareComponent_Conditional_9_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "img", 13);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 14);
    \u0275\u0275listener("click", function CompareComponent_Conditional_9_Conditional_0_For_3_Template_button_click_4_listener() {
      const product_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeProduct(product_r5.id));
    });
    \u0275\u0275elementStart(5, "span", 3);
    \u0275\u0275text(6, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", product_r5.imageUrl || "https://placehold.co/40x40", \u0275\u0275sanitizeUrl)("alt", product_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r5.name);
  }
}
function CompareComponent_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 10);
    \u0275\u0275repeaterCreate(2, CompareComponent_Conditional_9_Conditional_0_For_3_Template, 7, 3, "div", 11, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 12);
    \u0275\u0275listener("click", function CompareComponent_Conditional_9_Conditional_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadComparison());
    });
    \u0275\u0275elementStart(5, "span", 3);
    \u0275\u0275text(6, "compare_arrows");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " So s\xE1nh ngay ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.compareService.compareList());
  }
}
function CompareComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "div", 15);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0110ang t\u1EA3i d\u1EEF li\u1EC7u so s\xE1nh...");
    \u0275\u0275elementEnd()();
  }
}
function CompareComponent_Conditional_9_Conditional_2_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const spec_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(spec_r6.specName);
  }
}
function CompareComponent_Conditional_9_Conditional_2_For_22_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(product_r8.price));
  }
}
function CompareComponent_Conditional_9_Conditional_2_For_22_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(product_r8.price));
  }
}
function CompareComponent_Conditional_9_Conditional_2_For_22_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2014 ");
  }
}
function CompareComponent_Conditional_9_Conditional_2_For_22_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const spec_r9 = ctx.$implicit;
    const product_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSpecValue(spec_r9, product_r8.id), " ");
  }
}
function CompareComponent_Conditional_9_Conditional_2_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 23)(2, "div", 24);
    \u0275\u0275element(3, "img", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3", 25);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 26)(7, "span", 27);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, CompareComponent_Conditional_9_Conditional_2_For_22_Conditional_9_Template, 2, 1, "span", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 29)(11, "a", 30);
    \u0275\u0275text(12, "Xem s\u1EA3n ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 31);
    \u0275\u0275listener("click", function CompareComponent_Conditional_9_Conditional_2_For_22_Template_button_click_13_listener() {
      const product_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeProduct(product_r8.id));
    });
    \u0275\u0275elementStart(14, "span", 3);
    \u0275\u0275text(15, "close");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(16, "div", 32);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 33);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 32);
    \u0275\u0275template(21, CompareComponent_Conditional_9_Conditional_2_For_22_Conditional_21_Template, 2, 1, "span", 34)(22, CompareComponent_Conditional_9_Conditional_2_For_22_Conditional_22_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 32);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 32);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 32);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 32)(30, "span", 35);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 36);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(34, CompareComponent_Conditional_9_Conditional_2_For_22_For_35_Template, 2, 1, "div", 32, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", product_r8.imageUrl || "https://placehold.co/200x200", \u0275\u0275sanitizeUrl)("alt", product_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r8.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(product_r8.salePrice || product_r8.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(9, product_r8.salePrice ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(14, _c0, product_r8.slug));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(product_r8.brand || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(product_r8.salePrice || product_r8.price));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(21, product_r8.salePrice ? 21 : 22);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r8.storage || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r8.ram || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r8.color || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getStars(product_r8.rating));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", product_r8.reviewCount, ")");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.compareResult().comparisonTable);
  }
}
function CompareComponent_Conditional_9_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "a", 37)(2, "span", 3);
    \u0275\u0275text(3, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Th\xEAm s\u1EA3n ph\u1EA9m kh\xE1c (", ctx_r1.compareService.count(), "/4) ");
  }
}
function CompareComponent_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 17)(2, "div", 18)(3, "div", 19);
    \u0275\u0275text(4, "Th\xF4ng s\u1ED1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 20);
    \u0275\u0275text(6, "Th\u01B0\u01A1ng hi\u1EC7u");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 20);
    \u0275\u0275text(8, "Gi\xE1 b\xE1n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 20);
    \u0275\u0275text(10, "Gi\xE1 g\u1ED1c");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 20);
    \u0275\u0275text(12, "B\u1ED9 nh\u1EDB");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 20);
    \u0275\u0275text(14, "RAM");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 20);
    \u0275\u0275text(16, "M\xE0u s\u1EAFc");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 20);
    \u0275\u0275text(18, "\u0110\xE1nh gi\xE1");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(19, CompareComponent_Conditional_9_Conditional_2_For_20_Template, 2, 1, "div", 20, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(21, CompareComponent_Conditional_9_Conditional_2_For_22_Template, 36, 16, "div", 21, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, CompareComponent_Conditional_9_Conditional_2_Conditional_23_Template, 5, 1, "div", 22);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r1.compareResult().comparisonTable);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.compareResult().products);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(23, ctx_r1.compareService.count() < 4 ? 23 : -1);
  }
}
function CompareComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CompareComponent_Conditional_9_Conditional_0_Template, 8, 0, "div", 8)(1, CompareComponent_Conditional_9_Conditional_1_Template, 4, 0, "div", 9)(2, CompareComponent_Conditional_9_Conditional_2_Template, 24, 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(0, !ctx_r1.compareResult() && !ctx_r1.loading() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(1, ctx_r1.loading() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(2, ctx_r1.compareResult() && !ctx_r1.loading() ? 2 : -1);
  }
}
var CompareComponent = class _CompareComponent {
  constructor(compareService) {
    this.compareService = compareService;
    this.loading = signal(false);
    this.compareResult = signal(null);
  }
  ngOnInit() {
    if (this.compareService.count() >= 2) {
      this.loadComparison();
    }
  }
  loadComparison() {
    const ids = this.compareService.compareList().map((p) => p.id);
    if (ids.length < 2)
      return;
    this.loading.set(true);
    this.compareService.getComparison(ids).subscribe({
      next: (result) => {
        this.compareResult.set(result);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        alert("Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u so s\xE1nh");
      }
    });
  }
  removeProduct(productId) {
    this.compareService.removeFromCompare(productId);
    this.compareResult.set(null);
    if (this.compareService.count() >= 2) {
      this.loadComparison();
    }
  }
  clearAll() {
    this.compareService.clearCompare();
    this.compareResult.set(null);
  }
  getSpecValue(spec, productId) {
    const val = spec.values.find((v) => v.productId === productId);
    return val ? String(val.value) : "\u2014";
  }
  getStars(rating) {
    const full = Math.round(rating);
    return "\u2605".repeat(full) + "\u2606".repeat(5 - full);
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  static {
    this.\u0275fac = function CompareComponent_Factory(t) {
      return new (t || _CompareComponent)(\u0275\u0275directiveInject(CompareService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompareComponent, selectors: [["app-compare"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 2, consts: [[1, "compare-page"], [1, "container"], [1, "page-header"], [1, "material-icons"], [1, "btn", "btn-secondary"], [1, "empty-state"], [1, "btn", "btn-secondary", 3, "click"], ["routerLink", "/products", 1, "btn", "btn-primary"], [1, "compare-prompt"], [1, "loading-state"], [1, "selected-products"], [1, "selected-product-chip"], [1, "btn", "btn-primary", "btn-lg", 3, "click"], [3, "src", "alt"], [3, "click"], [1, "spinner"], [1, "compare-table-wrapper"], [1, "compare-table"], [1, "compare-col", "label-col"], [1, "compare-header-cell", "spec-label-header"], [1, "compare-cell", "spec-row-label"], [1, "compare-col", "product-col"], [1, "add-more"], [1, "compare-header-cell", "product-header"], [1, "product-image-wrap"], [1, "product-compare-name"], [1, "compare-price"], [1, "current-price"], [1, "original-price-small"], [1, "product-col-actions"], [1, "btn", "btn-primary", "btn-sm", 3, "routerLink"], [1, "btn", "btn-secondary", "btn-sm", 3, "click"], [1, "compare-cell"], [1, "compare-cell", "price-cell"], [1, "line-through"], [1, "rating-stars"], [1, "rating-count"], ["routerLink", "/products", 1, "btn", "btn-secondary"]], template: function CompareComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h1")(4, "span", 3);
        \u0275\u0275text(5, "compare_arrows");
        \u0275\u0275elementEnd();
        \u0275\u0275text(6, " So s\xE1nh s\u1EA3n ph\u1EA9m ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, CompareComponent_Conditional_7_Template, 4, 0, "button", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, CompareComponent_Conditional_8_Template, 11, 0, "div", 5)(9, CompareComponent_Conditional_9_Template, 3, 3);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275conditional(7, ctx.compareService.count() > 0 ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(8, ctx.compareService.count() < 2 ? 8 : 9);
      }
    }, dependencies: [RouterLink], styles: ["\n\n.compare-page[_ngcontent-%COMP%] {\n  padding: 40px 0 60px;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 40px;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 32px;\n  font-weight: 700;\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 36px;\n  color: var(--primary);\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 80px 20px;\n  background: white;\n  border-radius: 16px;\n}\n.empty-state[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 80px;\n  color: var(--text-light);\n  margin-bottom: 20px;\n  display: block;\n}\n.empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  margin-bottom: 12px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-bottom: 24px;\n}\n.compare-prompt[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 32px;\n  text-align: center;\n}\n.selected-products[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  justify-content: center;\n  margin-bottom: 24px;\n}\n.selected-product-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--bg-secondary);\n  border-radius: 12px;\n  padding: 8px 12px;\n}\n.selected-product-chip[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 6px;\n  object-fit: cover;\n}\n.selected-product-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  max-width: 160px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.selected-product-chip[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  cursor: pointer;\n  color: var(--text-secondary);\n  padding: 0;\n  display: flex;\n  align-items: center;\n}\n.selected-product-chip[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 4px solid var(--border-color);\n  border-top-color: var(--primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.compare-table-wrapper[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  border-radius: 16px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);\n}\n.compare-table[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 800px;\n  background: white;\n  border-radius: 16px;\n  overflow: hidden;\n}\n.compare-col[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 200px;\n}\n.label-col[_ngcontent-%COMP%] {\n  flex: 0 0 180px;\n  min-width: 180px;\n  background: #f8fafc;\n}\n.compare-header-cell[_ngcontent-%COMP%] {\n  padding: 20px;\n  border-bottom: 2px solid var(--border-color);\n  min-height: 280px;\n  display: flex;\n  flex-direction: column;\n}\n.spec-label-header[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  justify-content: flex-end;\n  font-weight: 700;\n  font-size: 14px;\n  color: var(--text-secondary);\n}\n.product-header[_ngcontent-%COMP%] {\n  align-items: center;\n  text-align: center;\n  gap: 12px;\n}\n.product-image-wrap[_ngcontent-%COMP%] {\n  width: 140px;\n  height: 140px;\n  margin: 0 auto;\n}\n.product-image-wrap[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.product-compare-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 1.4;\n  margin: 0;\n}\n.compare-price[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n}\n.current-price[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--danger);\n}\n.original-price-small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-light);\n  text-decoration: line-through;\n}\n.product-col-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n  justify-content: center;\n}\n.compare-cell[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  border-bottom: 1px solid var(--border-color);\n  font-size: 14px;\n  min-height: 50px;\n  display: flex;\n  align-items: center;\n}\n.spec-row-label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--text-secondary);\n  font-size: 13px;\n}\n.price-cell[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--danger);\n}\n.rating-stars[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.rating-count[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 12px;\n  margin-left: 4px;\n}\n.line-through[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n  color: var(--text-light);\n}\n.add-more[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-top: 24px;\n}\n@media (max-width: 768px) {\n  .page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n}\n/*# sourceMappingURL=compare.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompareComponent, { className: "CompareComponent", filePath: "src\\app\\features\\compare\\compare.component.ts", lineNumber: 388 });
})();
export {
  CompareComponent
};
//# sourceMappingURL=chunk-EDWMQRN4.js.map
