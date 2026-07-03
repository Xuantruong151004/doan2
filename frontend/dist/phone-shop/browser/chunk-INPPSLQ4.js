import {
  OrderService
} from "./chunk-UMLOQX7G.js";
import "./chunk-BMKVMGER.js";
import {
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMapInterpolate1,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-UKAQQTWP.js";
import "./chunk-GLLL6ZVE.js";

// src/app/features/admin/order-management/order-management.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function OrderManagementComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 16);
    \u0275\u0275text(2, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd()();
  }
}
function OrderManagementComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 17);
    \u0275\u0275text(2, "Kh\xF4ng c\xF3 \u0111\u01A1n h\xE0ng n\xE0o");
    \u0275\u0275elementEnd()();
  }
}
function OrderManagementComponent_Conditional_44_For_1_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function OrderManagementComponent_Conditional_44_For_1_Conditional_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const order_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.confirmOrder(order_r2.id));
    });
    \u0275\u0275elementStart(1, "span", 13);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd()();
  }
}
function OrderManagementComponent_Conditional_44_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "span", 18);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td")(5, "div", 19)(6, "span", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 21);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "td")(11, "span", 22);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "select", 23);
    \u0275\u0275listener("change", function OrderManagementComponent_Conditional_44_For_1_Template_select_change_17_listener($event) {
      const order_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateStatus(order_r2.id, $event));
    });
    \u0275\u0275elementStart(18, "option", 5);
    \u0275\u0275text(19, "Ch\u1EDD x\xE1c nh\u1EADn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option", 6);
    \u0275\u0275text(21, "\u0110\xE3 x\xE1c nh\u1EADn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "option", 7);
    \u0275\u0275text(23, "\u0110ang x\u1EED l\xFD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "option", 8);
    \u0275\u0275text(25, "\u0110ang giao");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "option", 9);
    \u0275\u0275text(27, "\u0110\xE3 giao");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "option", 10);
    \u0275\u0275text(29, "\u0110\xE3 h\u1EE7y");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "td");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "td")(33, "div", 24);
    \u0275\u0275template(34, OrderManagementComponent_Conditional_44_For_1_Conditional_34_Template, 3, 0, "button", 25);
    \u0275\u0275elementStart(35, "button", 26)(36, "span", 13);
    \u0275\u0275text(37, "visibility");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const order_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(order_r2.orderCode);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(order_r2.shippingName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(order_r2.shippingPhone);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(order_r2.totalAmount));
    \u0275\u0275advance(2);
    \u0275\u0275classMapInterpolate1("payment-status status-", order_r2.paymentStatus, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getPaymentLabel(order_r2.paymentStatus), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", order_r2.status);
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(order_r2.createdAt));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(34, order_r2.status === "pending" ? 34 : -1);
  }
}
function OrderManagementComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, OrderManagementComponent_Conditional_44_For_1_Template, 38, 11, "tr", null, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.orders());
  }
}
var OrderManagementComponent = class _OrderManagementComponent {
  constructor(orderService) {
    this.orderService = orderService;
    this.orders = signal([]);
    this.loading = signal(true);
    this.progressing = signal(false);
    this.statusFilter = "";
  }
  ngOnInit() {
    this.loadOrders();
  }
  loadOrders() {
    this.loading.set(true);
    this.orderService.getAllOrders({ status: this.statusFilter || void 0 }).subscribe({
      next: (response) => {
        this.orders.set(response.data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
  filterByStatus(event) {
    this.statusFilter = event.target.value;
    this.loadOrders();
  }
  updateStatus(orderId, event) {
    const status = event.target.value;
    this.orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => this.loadOrders(),
      error: () => alert("Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i")
    });
  }
  confirmOrder(orderId) {
    this.orderService.updateOrderStatus(orderId, "confirmed").subscribe({
      next: () => {
        this.loadOrders();
      },
      error: () => alert("Kh\xF4ng th\u1EC3 x\xE1c nh\u1EADn \u0111\u01A1n h\xE0ng")
    });
  }
  getPaymentLabel(status) {
    const labels = {
      pending: "Ch\u01B0a thanh to\xE1n",
      paid: "\u0110\xE3 thanh to\xE1n",
      failed: "Th\u1EA5t b\u1EA1i",
      refunded: "\u0110\xE3 ho\xE0n ti\u1EC1n"
    };
    return labels[status] || status;
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("vi-VN");
  }
  progressAllOrders() {
    this.progressing.set(true);
    this.orderService.progressAllNow().subscribe({
      next: () => {
        this.loadOrders();
        this.progressing.set(false);
        alert("\u0110\xE3 ti\u1EBFn h\xE0nh t\u1EA5t c\u1EA3 \u0111\u01A1n h\xE0ng th\xE0nh c\xF4ng!");
      },
      error: () => {
        this.progressing.set(false);
        alert("Kh\xF4ng th\u1EC3 ti\u1EBFn h\xE0nh \u0111\u01A1n h\xE0ng");
      }
    });
  }
  static {
    this.\u0275fac = function OrderManagementComponent_Factory(t) {
      return new (t || _OrderManagementComponent)(\u0275\u0275directiveInject(OrderService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrderManagementComponent, selectors: [["app-order-management"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 45, vars: 3, consts: [[1, "order-management"], [1, "toolbar"], [1, "filter-group"], [3, "change"], ["value", ""], ["value", "pending"], ["value", "confirmed"], ["value", "processing"], ["value", "shipping"], ["value", "delivered"], ["value", "cancelled"], [1, "action-group"], [1, "btn-progress", 3, "click", "disabled"], [1, "material-icons"], [1, "table-container"], [1, "data-table"], ["colspan", "7", 1, "loading-cell"], ["colspan", "7", 1, "empty-cell"], [1, "order-code"], [1, "customer-info"], [1, "name"], [1, "phone"], [1, "total"], [1, "status-select", 3, "change", "value"], [1, "action-buttons"], ["title", "X\xE1c nh\u1EADn nhanh", 1, "action-btn", "confirm"], ["title", "Xem chi ti\u1EBFt", 1, "action-btn", "view"], ["title", "X\xE1c nh\u1EADn nhanh", 1, "action-btn", "confirm", 3, "click"]], template: function OrderManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "select", 3);
        \u0275\u0275listener("change", function OrderManagementComponent_Template_select_change_3_listener($event) {
          return ctx.filterByStatus($event);
        });
        \u0275\u0275elementStart(4, "option", 4);
        \u0275\u0275text(5, "T\u1EA5t c\u1EA3 tr\u1EA1ng th\xE1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "option", 5);
        \u0275\u0275text(7, "Ch\u1EDD x\xE1c nh\u1EADn");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "option", 6);
        \u0275\u0275text(9, "\u0110\xE3 x\xE1c nh\u1EADn");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "option", 7);
        \u0275\u0275text(11, "\u0110ang x\u1EED l\xFD");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "option", 8);
        \u0275\u0275text(13, "\u0110ang giao");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "option", 9);
        \u0275\u0275text(15, "\u0110\xE3 giao");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "option", 10);
        \u0275\u0275text(17, "\u0110\xE3 h\u1EE7y");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(18, "div", 11)(19, "button", 12);
        \u0275\u0275listener("click", function OrderManagementComponent_Template_button_click_19_listener() {
          return ctx.progressAllOrders();
        });
        \u0275\u0275elementStart(20, "span", 13);
        \u0275\u0275text(21, "fast_forward");
        \u0275\u0275elementEnd();
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 14)(24, "table", 15)(25, "thead")(26, "tr")(27, "th");
        \u0275\u0275text(28, "M\xE3 \u0111\u01A1n");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "th");
        \u0275\u0275text(30, "Kh\xE1ch h\xE0ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "th");
        \u0275\u0275text(32, "T\u1ED5ng ti\u1EC1n");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "th");
        \u0275\u0275text(34, "Thanh to\xE1n");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "th");
        \u0275\u0275text(36, "Tr\u1EA1ng th\xE1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "th");
        \u0275\u0275text(38, "Ng\xE0y \u0111\u1EB7t");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "th");
        \u0275\u0275text(40, "Thao t\xE1c");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(41, "tbody");
        \u0275\u0275template(42, OrderManagementComponent_Conditional_42_Template, 3, 0, "tr")(43, OrderManagementComponent_Conditional_43_Template, 3, 0)(44, OrderManagementComponent_Conditional_44_Template, 2, 0);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(19);
        \u0275\u0275property("disabled", ctx.progressing());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.progressing() ? "\u0110ang x\u1EED l\xFD..." : "Ti\u1EBFn h\xE0nh t\u1EA5t c\u1EA3", " ");
        \u0275\u0275advance(20);
        \u0275\u0275conditional(42, ctx.loading() ? 42 : ctx.orders().length === 0 ? 43 : 44);
      }
    }, styles: ["\n\n.toolbar[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.action-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.btn-progress[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-progress[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);\n}\n.btn-progress[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.btn-progress[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  padding: 10px 16px;\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  background: white;\n  min-width: 200px;\n}\n.table-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border-color);\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  font-weight: 600;\n  font-size: 13px;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n}\n.order-code[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--primary);\n}\n.customer-info[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 500;\n}\n.customer-info[_ngcontent-%COMP%]   .phone[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-secondary);\n}\n.total[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--danger);\n}\n.payment-status[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: var(--warning);\n}\n.status-paid[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: var(--success);\n}\n.status-failed[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n}\n.status-select[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  border: 1px solid var(--border-color);\n  border-radius: 6px;\n  background: white;\n  font-size: 13px;\n}\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s;\n}\n.action-btn.view[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.1);\n  color: var(--primary);\n}\n.action-btn.view[_ngcontent-%COMP%]:hover {\n  background: rgba(37, 99, 235, 0.2);\n}\n.action-btn.confirm[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.15);\n  color: #059669;\n}\n.action-btn.confirm[_ngcontent-%COMP%]:hover {\n  background: rgba(16, 185, 129, 0.3);\n  transform: scale(1.05);\n}\n.action-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.loading-cell[_ngcontent-%COMP%], .empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px !important;\n  color: var(--text-secondary);\n}\n/*# sourceMappingURL=order-management.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrderManagementComponent, { className: "OrderManagementComponent", filePath: "src\\app\\features\\admin\\order-management\\order-management.component.ts", lineNumber: 272 });
})();
export {
  OrderManagementComponent
};
//# sourceMappingURL=chunk-INPPSLQ4.js.map
