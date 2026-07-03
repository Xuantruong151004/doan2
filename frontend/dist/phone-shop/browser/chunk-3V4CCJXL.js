import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-PRADD63G.js";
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
  ɵɵclassProp,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UKAQQTWP.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-GLLL6ZVE.js";

// src/app/features/admin/customer-management/customer-management.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function CustomerManagementComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 18)(2, "div", 19);
    \u0275\u0275element(3, "div", 20);
    \u0275\u0275text(4, " \u0110ang t\u1EA3i... ");
    \u0275\u0275elementEnd()()();
  }
}
function CustomerManagementComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 21);
    \u0275\u0275text(2, "Kh\xF4ng c\xF3 kh\xE1ch h\xE0ng n\xE0o");
    \u0275\u0275elementEnd()();
  }
}
function CustomerManagementComponent_Conditional_52_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "div", 23)(5, "div", 24);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 25);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 26);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td")(19, "span", 27)(20, "span", 3);
    \u0275\u0275text(21, "stars");
    \u0275\u0275elementEnd();
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td")(24, "span", 28);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "td")(27, "div", 29)(28, "button", 30);
    \u0275\u0275listener("click", function CustomerManagementComponent_Conditional_52_For_1_Template_button_click_28_listener() {
      const customer_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleActive(customer_r2));
    });
    \u0275\u0275elementStart(29, "span", 3);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 31);
    \u0275\u0275listener("click", function CustomerManagementComponent_Conditional_52_For_1_Template_button_click_32_listener() {
      const customer_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewDetail(customer_r2));
    });
    \u0275\u0275elementStart(33, "span", 3);
    \u0275\u0275text(34, "visibility");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const customer_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", customer_r2.id, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.getInitials(customer_r2.fullName));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(customer_r2.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(customer_r2.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(customer_r2.phone || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275classMapInterpolate1("customer-type type-", customer_r2.customerType, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getCustomerTypeLabel(customer_r2.customerType), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(customer_r2.totalSpent));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", customer_r2.loyaltyPoints, " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", customer_r2.isActive)("inactive", !customer_r2.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", customer_r2.isActive ? "\u2713 Ho\u1EA1t \u0111\u1ED9ng" : "\u2717 B\u1ECB kh\xF3a", " ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("lock-btn", customer_r2.isActive)("unlock-btn", !customer_r2.isActive);
    \u0275\u0275property("disabled", ctx_r2.togglingId === customer_r2.id)("title", customer_r2.isActive ? "Kh\xF3a t\xE0i kho\u1EA3n" : "M\u1EDF kh\xF3a t\xE0i kho\u1EA3n");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(customer_r2.isActive ? "lock" : "lock_open");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", customer_r2.isActive ? "Kh\xF3a" : "M\u1EDF kh\xF3a", " ");
  }
}
function CustomerManagementComponent_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CustomerManagementComponent_Conditional_52_For_1_Template, 35, 24, "tr", null, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.filteredCustomers());
  }
}
function CustomerManagementComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275listener("click", function CustomerManagementComponent_Conditional_53_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDetail());
    });
    \u0275\u0275elementStart(1, "div", 33);
    \u0275\u0275listener("click", function CustomerManagementComponent_Conditional_53_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 34)(3, "h2");
    \u0275\u0275text(4, "Chi ti\u1EBFt kh\xE1ch h\xE0ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 35);
    \u0275\u0275listener("click", function CustomerManagementComponent_Conditional_53_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDetail());
    });
    \u0275\u0275elementStart(6, "span", 3);
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 36)(9, "div", 37)(10, "div", 38);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div")(13, "h3");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 39)(18, "div", 40)(19, "span", 41);
    \u0275\u0275text(20, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 40)(24, "span", 41);
    \u0275\u0275text(25, "\u0110i\u1EC7n tho\u1EA1i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 40)(29, "span", 41);
    \u0275\u0275text(30, "\u0110\u1ECBa ch\u1EC9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 40)(34, "span", 41);
    \u0275\u0275text(35, "T\u1ED5ng chi ti\xEAu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 42);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 40)(39, "span", 41);
    \u0275\u0275text(40, "\u0110i\u1EC3m t\xEDch l\u0169y");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 40)(44, "span", 41);
    \u0275\u0275text(45, "Tr\u1EA1ng th\xE1i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span", 28);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(48, "div", 43)(49, "button", 44);
    \u0275\u0275listener("click", function CustomerManagementComponent_Conditional_53_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDetail());
    });
    \u0275\u0275text(50, "\u0110\xF3ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "button", 45);
    \u0275\u0275listener("click", function CustomerManagementComponent_Conditional_53_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.toggleActive(ctx_r2.selectedCustomer);
      return \u0275\u0275resetView(ctx_r2.closeDetail());
    });
    \u0275\u0275elementStart(52, "span", 3);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd();
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r2.getInitials(ctx_r2.selectedCustomer.fullName));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.selectedCustomer.fullName);
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("customer-type type-", ctx_r2.selectedCustomer.customerType, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getCustomerTypeLabel(ctx_r2.selectedCustomer.customerType), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.selectedCustomer.email);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.selectedCustomer.phone || "Ch\u01B0a c\u1EADp nh\u1EADt");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.selectedCustomer.address || "Ch\u01B0a c\u1EADp nh\u1EADt");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(ctx_r2.selectedCustomer.totalSpent));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r2.selectedCustomer.loyaltyPoints, " \u0111i\u1EC3m");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r2.selectedCustomer.isActive)("inactive", !ctx_r2.selectedCustomer.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.selectedCustomer.isActive ? "Ho\u1EA1t \u0111\u1ED9ng" : "B\u1ECB kh\xF3a", " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("btn-danger", ctx_r2.selectedCustomer.isActive)("btn-success", !ctx_r2.selectedCustomer.isActive);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.selectedCustomer.isActive ? "lock" : "lock_open");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.selectedCustomer.isActive ? "Kh\xF3a t\xE0i kho\u1EA3n" : "M\u1EDF kh\xF3a t\xE0i kho\u1EA3n", " ");
  }
}
var CustomerManagementComponent = class _CustomerManagementComponent {
  constructor(http) {
    this.http = http;
    this.customers = signal([]);
    this.filteredCustomers = signal([]);
    this.loading = signal(true);
    this.selectedCustomer = null;
    this.togglingId = null;
    this.searchTerm = "";
    this.filterType = "";
    this.filterStatus = "";
  }
  ngOnInit() {
    this.loadCustomers();
  }
  loadCustomers() {
    this.loading.set(true);
    this.http.get(`${environment.apiUrl}/users`).subscribe({
      next: (customers) => {
        this.customers.set(customers);
        this.filteredCustomers.set(customers);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
  filterCustomers() {
    let result = this.customers();
    if (this.searchTerm) {
      const q = this.searchTerm.toLowerCase();
      result = result.filter((c) => c.fullName?.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q) || c.phone?.includes(q));
    }
    if (this.filterType)
      result = result.filter((c) => c.customerType === this.filterType);
    if (this.filterStatus === "active")
      result = result.filter((c) => c.isActive);
    if (this.filterStatus === "inactive")
      result = result.filter((c) => !c.isActive);
    this.filteredCustomers.set(result);
  }
  /** Khóa/mở tài khoản khách hàng */
  toggleActive(customer) {
    const action = customer.isActive ? "kh\xF3a" : "m\u1EDF kh\xF3a";
    if (!confirm(`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n ${action} t\xE0i kho\u1EA3n c\u1EE7a "${customer.fullName}"?`))
      return;
    this.togglingId = customer.id;
    this.http.patch(`${environment.apiUrl}/users/${customer.id}/toggle-active`, {}).subscribe({
      next: (updated) => {
        this.customers.update((list) => list.map((c) => c.id === customer.id ? __spreadProps(__spreadValues({}, c), { isActive: !c.isActive }) : c));
        this.filterCustomers();
        this.togglingId = null;
      },
      error: () => {
        this.togglingId = null;
        alert(`Kh\xF4ng th\u1EC3 ${action} t\xE0i kho\u1EA3n. Vui l\xF2ng th\u1EED l\u1EA1i.`);
      }
    });
  }
  viewDetail(customer) {
    this.selectedCustomer = customer;
  }
  closeDetail() {
    this.selectedCustomer = null;
  }
  getInitials(name) {
    return (name || "K").split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
  }
  getCustomerTypeLabel(type) {
    const labels = {
      regular: "Th\u01B0\u1EDDng",
      silver: "\u{1F948} B\u1EA1c",
      gold: "\u{1F947} V\xE0ng",
      platinum: "\u{1F48E} Platinum"
    };
    return labels[type] || type;
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  static {
    this.\u0275fac = function CustomerManagementComponent_Factory(t) {
      return new (t || _CustomerManagementComponent)(\u0275\u0275directiveInject(HttpClient));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CustomerManagementComponent, selectors: [["app-customer-management"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 54, vars: 6, consts: [[1, "customer-management"], [1, "toolbar"], [1, "search-box-wrap"], [1, "material-icons"], ["type", "text", "placeholder", "T\xECm kh\xE1ch h\xE0ng...", 3, "ngModelChange", "input", "ngModel"], [1, "filter-wrap"], [3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "regular"], ["value", "silver"], ["value", "gold"], ["value", "platinum"], ["value", "active"], ["value", "inactive"], [1, "count-info"], [1, "table-container"], [1, "data-table"], [1, "modal-overlay"], ["colspan", "9", 1, "loading-cell"], [1, "loading-inner"], [1, "spinner"], ["colspan", "9", 1, "empty-cell"], [1, "id-cell"], [1, "customer-name-cell"], [1, "avatar-sm"], [1, "customer-name"], [1, "spent-cell"], [1, "points-badge"], [1, "status"], [1, "actions"], [1, "toggle-btn", 3, "click", "disabled", "title"], ["title", "Xem chi ti\u1EBFt", 1, "action-btn", "view-btn", 3, "click"], [1, "modal-overlay", 3, "click"], [1, "modal", 3, "click"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "customer-detail-header"], [1, "big-avatar"], [1, "detail-grid"], [1, "detail-row"], [1, "dlabel"], [1, "text-danger", "font-bold"], [1, "modal-footer"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", 3, "click"]], template: function CustomerManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "input", 4);
        \u0275\u0275twoWayListener("ngModelChange", function CustomerManagementComponent_Template_input_ngModelChange_5_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
          return $event;
        });
        \u0275\u0275listener("input", function CustomerManagementComponent_Template_input_input_5_listener() {
          return ctx.filterCustomers();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 5)(7, "select", 6);
        \u0275\u0275twoWayListener("ngModelChange", function CustomerManagementComponent_Template_select_ngModelChange_7_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filterType, $event) || (ctx.filterType = $event);
          return $event;
        });
        \u0275\u0275listener("change", function CustomerManagementComponent_Template_select_change_7_listener() {
          return ctx.filterCustomers();
        });
        \u0275\u0275elementStart(8, "option", 7);
        \u0275\u0275text(9, "T\u1EA5t c\u1EA3 lo\u1EA1i KH");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "option", 8);
        \u0275\u0275text(11, "Th\u01B0\u1EDDng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "option", 9);
        \u0275\u0275text(13, "B\u1EA1c");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "option", 10);
        \u0275\u0275text(15, "V\xE0ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "option", 11);
        \u0275\u0275text(17, "Platinum");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "select", 6);
        \u0275\u0275twoWayListener("ngModelChange", function CustomerManagementComponent_Template_select_ngModelChange_18_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
          return $event;
        });
        \u0275\u0275listener("change", function CustomerManagementComponent_Template_select_change_18_listener() {
          return ctx.filterCustomers();
        });
        \u0275\u0275elementStart(19, "option", 7);
        \u0275\u0275text(20, "T\u1EA5t c\u1EA3 tr\u1EA1ng th\xE1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "option", 12);
        \u0275\u0275text(22, "Ho\u1EA1t \u0111\u1ED9ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "option", 13);
        \u0275\u0275text(24, "B\u1ECB kh\xF3a");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(25, "span", 14);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "div", 15)(28, "table", 16)(29, "thead")(30, "tr")(31, "th");
        \u0275\u0275text(32, "ID");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "th");
        \u0275\u0275text(34, "Kh\xE1ch h\xE0ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "th");
        \u0275\u0275text(36, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "th");
        \u0275\u0275text(38, "\u0110i\u1EC7n tho\u1EA1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "th");
        \u0275\u0275text(40, "Lo\u1EA1i KH");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "th");
        \u0275\u0275text(42, "T\u1ED5ng chi ti\xEAu");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "th");
        \u0275\u0275text(44, "\u0110i\u1EC3m t\xEDch l\u0169y");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "th");
        \u0275\u0275text(46, "Tr\u1EA1ng th\xE1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "th");
        \u0275\u0275text(48, "Thao t\xE1c");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(49, "tbody");
        \u0275\u0275template(50, CustomerManagementComponent_Conditional_50_Template, 5, 0, "tr")(51, CustomerManagementComponent_Conditional_51_Template, 3, 0)(52, CustomerManagementComponent_Conditional_52_Template, 2, 0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(53, CustomerManagementComponent_Conditional_53_Template, 55, 22, "div", 17);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.filterType);
        \u0275\u0275advance(11);
        \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1("", ctx.filteredCustomers().length, " kh\xE1ch h\xE0ng");
        \u0275\u0275advance(24);
        \u0275\u0275conditional(50, ctx.loading() ? 50 : ctx.filteredCustomers().length === 0 ? 51 : 52);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(53, ctx.selectedCustomer ? 53 : -1);
      }
    }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.search-box-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: white;\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  padding: 8px 14px;\n  flex: 1;\n  max-width: 300px;\n}\n.search-box-wrap[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 20px;\n}\n.search-box-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  font-size: 14px;\n  width: 100%;\n}\n.filter-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.filter-wrap[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  padding: 9px 14px;\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  background: white;\n  font-size: 14px;\n}\n.count-info[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-secondary);\n  white-space: nowrap;\n}\n.table-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n}\n.data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border-color);\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  font-weight: 600;\n  font-size: 12px;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.id-cell[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 13px;\n}\n.customer-name-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.avatar-sm[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #1d4ed8);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.customer-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.customer-type[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.type-regular[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: var(--text-secondary);\n}\n.type-silver[_ngcontent-%COMP%] {\n  background: #e2e8f0;\n  color: #475569;\n}\n.type-gold[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.2);\n  color: #b45309;\n}\n.type-platinum[_ngcontent-%COMP%] {\n  background: rgba(139, 92, 246, 0.2);\n  color: #7c3aed;\n}\n.spent-cell[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--danger);\n}\n.points-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13px;\n  color: var(--warning);\n  font-weight: 600;\n}\n.points-badge[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.status.active[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.12);\n  color: var(--success);\n}\n.status.inactive[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.12);\n  color: var(--danger);\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 14px;\n  border-radius: 8px;\n  border: none;\n  cursor: pointer;\n  font-size: 13px;\n  font-weight: 600;\n  transition: all 0.2s;\n}\n.toggle-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.toggle-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: wait;\n}\n.lock-btn[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: var(--danger);\n}\n.lock-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--danger);\n  color: white;\n}\n.unlock-btn[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: var(--success);\n}\n.unlock-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--success);\n  color: white;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.action-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.view-btn[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: var(--primary);\n}\n.loading-cell[_ngcontent-%COMP%], .empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px !important;\n  color: var(--text-secondary);\n}\n.loading-inner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border: 3px solid var(--border-color);\n  border-top-color: var(--primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n.modal[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  width: 100%;\n  max-width: 480px;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border-color);\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin: 0;\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-secondary);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 20px 24px;\n  border-top: 1px solid var(--border-color);\n}\n.customer-detail-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 24px;\n}\n.big-avatar[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #1d4ed8);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.customer-detail-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 20px;\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border-color);\n  font-size: 14px;\n}\n.dlabel[_ngcontent-%COMP%] {\n  width: 130px;\n  color: var(--text-secondary);\n  font-weight: 500;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.font-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.btn-success[_ngcontent-%COMP%] {\n  background: var(--success);\n  color: white;\n  border: none;\n}\n.btn-danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: white;\n  border: none;\n}\n/*# sourceMappingURL=customer-management.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CustomerManagementComponent, { className: "CustomerManagementComponent", filePath: "src\\app\\features\\admin\\customer-management\\customer-management.component.ts", lineNumber: 349 });
})();
export {
  CustomerManagementComponent
};
//# sourceMappingURL=chunk-3V4CCJXL.js.map
