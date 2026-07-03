import {
  RouterLink
} from "./chunk-P4B6ZKFU.js";
import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMapInterpolate1,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-UKAQQTWP.js";
import "./chunk-GLLL6ZVE.js";

// src/app/features/admin/dashboard/dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function DashboardComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "Ch\u01B0a c\xF3 \u0111\u01A1n h\xE0ng n\xE0o");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_47_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td")(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const order_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(order_r1.orderCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(order_r1.customerName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(order_r1.totalAmount));
    \u0275\u0275advance(2);
    \u0275\u0275classMapInterpolate1("status status-", order_r1.status, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getStatusLabel(order_r1.status));
  }
}
function DashboardComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 18)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "M\xE3 \u0111\u01A1n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Kh\xE1ch h\xE0ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "T\u1ED5ng ti\u1EC1n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Tr\u1EA1ng th\xE1i");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "tbody");
    \u0275\u0275repeaterCreate(12, DashboardComponent_Conditional_47_For_13_Template, 11, 7, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275repeater((tmp_1_0 = ctx_r1.data()) == null ? null : tmp_1_0.recentOrders);
  }
}
function DashboardComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "Ch\u01B0a c\xF3 s\u1EA3n ph\u1EA9m");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_56_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "img", 23);
    \u0275\u0275elementStart(2, "div", 24)(3, "span", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 26);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", product_r3.imageUrl || "https://via.placeholder.com/50x50", \u0275\u0275sanitizeUrl)("alt", product_r3.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(product_r3.price));
  }
}
function DashboardComponent_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275repeaterCreate(1, DashboardComponent_Conditional_56_For_2_Template, 7, 4, "div", 22, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater((tmp_1_0 = ctx_r1.data()) == null ? null : tmp_1_0.topProducts);
  }
}
var DashboardComponent = class _DashboardComponent {
  constructor(http) {
    this.http = http;
    this.data = signal(null);
    this.loading = signal(true);
  }
  ngOnInit() {
    this.loadDashboardData();
  }
  loadDashboardData() {
    this.http.get(`${environment.apiUrl}/admin/dashboard/stats`).subscribe({
      next: (response) => {
        this.data.set(response);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  formatRevenue(revenue) {
    if (revenue >= 1e9)
      return `${(revenue / 1e9).toFixed(1)}B \u0111`;
    if (revenue >= 1e6)
      return `${(revenue / 1e6).toFixed(1)}M \u0111`;
    return this.formatPrice(revenue);
  }
  getStatusLabel(status) {
    const labels = {
      pending: "Ch\u1EDD x\xE1c nh\u1EADn",
      confirmed: "\u0110\xE3 x\xE1c nh\u1EADn",
      processing: "\u0110ang x\u1EED l\xFD",
      shipping: "\u0110ang giao",
      delivered: "\u0110\xE3 giao",
      cancelled: "\u0110\xE3 h\u1EE7y"
    };
    return labels[status] || status;
  }
  static {
    this.\u0275fac = function DashboardComponent_Factory(t) {
      return new (t || _DashboardComponent)(\u0275\u0275directiveInject(HttpClient));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 57, vars: 6, consts: [[1, "dashboard"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon", "products"], [1, "material-icons"], [1, "stat-info"], [1, "stat-value"], [1, "stat-label"], [1, "stat-icon", "orders"], [1, "stat-icon", "customers"], [1, "stat-icon", "revenue"], [1, "dashboard-grid"], [1, "card"], [1, "card-header"], ["routerLink", "/admin/orders", 1, "view-all"], [1, "loading"], ["routerLink", "/admin/products", 1, "view-all"], [1, "placeholder"], [1, "mini-table"], [1, "order-code"], [1, "amount"], [1, "product-list"], [1, "product-item"], [3, "src", "alt"], [1, "product-info"], [1, "product-name"], [1, "product-price"]], template: function DashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "span", 4);
        \u0275\u0275text(5, "inventory_2");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 5)(7, "span", 6);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 7);
        \u0275\u0275text(10, "S\u1EA3n ph\u1EA9m");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 2)(12, "div", 8)(13, "span", 4);
        \u0275\u0275text(14, "shopping_cart");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 5)(16, "span", 6);
        \u0275\u0275text(17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "span", 7);
        \u0275\u0275text(19, "\u0110\u01A1n ch\u1EDD x\xE1c nh\u1EADn");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(20, "div", 2)(21, "div", 9)(22, "span", 4);
        \u0275\u0275text(23, "people");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 5)(25, "span", 6);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "span", 7);
        \u0275\u0275text(28, "Kh\xE1ch h\xE0ng");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(29, "div", 2)(30, "div", 10)(31, "span", 4);
        \u0275\u0275text(32, "payments");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(33, "div", 5)(34, "span", 6);
        \u0275\u0275text(35);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "span", 7);
        \u0275\u0275text(37, "Doanh thu th\xE1ng");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(38, "div", 11)(39, "div", 12)(40, "div", 13)(41, "h3");
        \u0275\u0275text(42, "\u0110\u01A1n h\xE0ng g\u1EA7n \u0111\xE2y");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "a", 14);
        \u0275\u0275text(44, "Xem t\u1EA5t c\u1EA3");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(45, DashboardComponent_Conditional_45_Template, 2, 0, "p", 15)(46, DashboardComponent_Conditional_46_Template, 2, 0)(47, DashboardComponent_Conditional_47_Template, 14, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(48, "div", 12)(49, "div", 13)(50, "h3");
        \u0275\u0275text(51, "S\u1EA3n ph\u1EA9m n\u1ED5i b\u1EADt");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "a", 16);
        \u0275\u0275text(53, "Xem t\u1EA5t c\u1EA3");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(54, DashboardComponent_Conditional_54_Template, 2, 0, "p", 15)(55, DashboardComponent_Conditional_55_Template, 2, 0)(56, DashboardComponent_Conditional_56_Template, 3, 0);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_1_0;
        let tmp_2_0;
        let tmp_3_0;
        let tmp_4_0;
        let tmp_5_0;
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(((tmp_0_0 = ctx.data()) == null ? null : tmp_0_0.stats == null ? null : tmp_0_0.stats.totalProducts) || 0);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(((tmp_1_0 = ctx.data()) == null ? null : tmp_1_0.stats == null ? null : tmp_1_0.stats.pendingOrders) || 0);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(((tmp_2_0 = ctx.data()) == null ? null : tmp_2_0.stats == null ? null : tmp_2_0.stats.totalCustomers) || 0);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.formatRevenue(((tmp_3_0 = ctx.data()) == null ? null : tmp_3_0.stats == null ? null : tmp_3_0.stats.monthlyRevenue) || 0));
        \u0275\u0275advance(10);
        \u0275\u0275conditional(45, ctx.loading() ? 45 : ((tmp_4_0 = ctx.data()) == null ? null : tmp_4_0.recentOrders == null ? null : tmp_4_0.recentOrders.length) === 0 ? 46 : 47);
        \u0275\u0275advance(9);
        \u0275\u0275conditional(54, ctx.loading() ? 54 : ((tmp_5_0 = ctx.data()) == null ? null : tmp_5_0.topProducts == null ? null : tmp_5_0.topProducts.length) === 0 ? 55 : 56);
      }
    }, dependencies: [RouterLink], styles: ["\n\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 24px;\n  margin-bottom: 32px;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.stat-icon[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.stat-icon[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: white;\n}\n.stat-icon.products[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #1d4ed8);\n}\n.stat-icon.orders[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n}\n.stat-icon.customers[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n}\n.stat-icon.revenue[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #8b5cf6,\n      #7c3aed);\n}\n.stat-value[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 28px;\n  font-weight: 700;\n}\n.stat-label[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 14px;\n}\n.dashboard-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 24px;\n}\n.card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin: 0;\n}\n.view-all[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-size: 14px;\n  font-weight: 500;\n}\n.placeholder[_ngcontent-%COMP%], .loading[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  text-align: center;\n  padding: 40px;\n}\n.mini-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.mini-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .mini-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px 8px;\n  text-align: left;\n  border-bottom: 1px solid var(--border-color);\n}\n.mini-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n}\n.order-code[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-weight: 500;\n}\n.amount[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--danger);\n}\n.status[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 500;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.status-confirmed[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.status-processing[_ngcontent-%COMP%] {\n  background: rgba(139, 92, 246, 0.1);\n  color: #8b5cf6;\n}\n.status-shipping[_ngcontent-%COMP%] {\n  background: rgba(6, 182, 212, 0.1);\n  color: #0891b2;\n}\n.status-delivered[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #059669;\n}\n.status-cancelled[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #dc2626;\n}\n.product-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.product-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 0;\n  border-bottom: 1px solid var(--border-color);\n}\n.product-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.product-item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 8px;\n  object-fit: cover;\n}\n.product-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.product-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 14px;\n}\n.product-price[_ngcontent-%COMP%] {\n  color: var(--danger);\n  font-weight: 600;\n  font-size: 13px;\n}\n@media (max-width: 1200px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .dashboard-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=dashboard.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src\\app\\features\\admin\\dashboard\\dashboard.component.ts", lineNumber: 322 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-OBSPW64T.js.map
