import {
  VoucherService
} from "./chunk-LSWN7YRE.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-PRADD63G.js";
import "./chunk-BMKVMGER.js";
import {
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UKAQQTWP.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-GLLL6ZVE.js";

// src/app/features/admin/voucher-management/voucher-management.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function VoucherManagementComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 17);
    \u0275\u0275text(2, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd()();
  }
}
function VoucherManagementComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 18)(2, "span", 19);
    \u0275\u0275text(3, "local_offer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275text(5, "Ch\u01B0a c\xF3 voucher n\xE0o");
    \u0275\u0275elementEnd()()();
  }
}
function VoucherManagementComponent_Conditional_60_For_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const voucher_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(voucher_r2.description);
  }
}
function VoucherManagementComponent_Conditional_60_For_1_Conditional_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const voucher_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("T\u1ED1i \u0111a ", ctx_r2.formatCompact(voucher_r2.maxDiscountAmount), "");
  }
}
function VoucherManagementComponent_Conditional_60_For_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, VoucherManagementComponent_Conditional_60_For_1_Conditional_15_Conditional_2_Template, 2, 1, "span", 37);
  }
  if (rf & 2) {
    const voucher_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", voucher_r2.value, "%");
    \u0275\u0275advance();
    \u0275\u0275conditional(2, voucher_r2.maxDiscountAmount ? 2 : -1);
  }
}
function VoucherManagementComponent_Conditional_60_For_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const voucher_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(voucher_r2.value));
  }
}
function VoucherManagementComponent_Conditional_60_For_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1, "Mi\u1EC5n ph\xED ship");
    \u0275\u0275elementEnd();
  }
}
function VoucherManagementComponent_Conditional_60_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td")(7, "div", 21);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, VoucherManagementComponent_Conditional_60_For_1_Conditional_9_Template, 2, 1, "div", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td")(11, "span", 23);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "div", 24);
    \u0275\u0275template(15, VoucherManagementComponent_Conditional_60_For_1_Conditional_15_Template, 3, 2)(16, VoucherManagementComponent_Conditional_60_For_1_Conditional_16_Template, 2, 1)(17, VoucherManagementComponent_Conditional_60_For_1_Conditional_17_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td")(19, "div", 25)(20, "span", 26);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 27);
    \u0275\u0275element(23, "div", 28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "td")(25, "div", 29)(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 30);
    \u0275\u0275text(29, "\u2192");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "td")(33, "button", 31);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_60_For_1_Template_button_click_33_listener() {
      const voucher_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleActive(voucher_r2));
    });
    \u0275\u0275element(34, "span", 32);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "td")(37, "div", 33)(38, "button", 34);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_60_For_1_Template_button_click_38_listener() {
      const voucher_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openEditModal(voucher_r2));
    });
    \u0275\u0275elementStart(39, "span", 3);
    \u0275\u0275text(40, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "button", 35);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_60_For_1_Template_button_click_41_listener() {
      const voucher_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.deleteVoucher(voucher_r2.id));
    });
    \u0275\u0275elementStart(42, "span", 3);
    \u0275\u0275text(43, "delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const voucher_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(voucher_r2.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(voucher_r2.code);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(voucher_r2.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(9, voucher_r2.description ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("type-" + voucher_r2.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getTypeLabel(voucher_r2.type), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(15, voucher_r2.type === "percentage" ? 15 : voucher_r2.type === "fixed_amount" ? 16 : 17);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", voucher_r2.usedCount, "/", voucher_r2.usageLimit, "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r2.getUsagePercent(voucher_r2), "%");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(voucher_r2.startDate));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(voucher_r2.endDate));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", voucher_r2.isActive)("inactive", !voucher_r2.isActive);
    \u0275\u0275property("title", voucher_r2.isActive ? "Nh\u1EA5n \u0111\u1EC3 t\u1EAFt" : "Nh\u1EA5n \u0111\u1EC3 b\u1EADt");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", voucher_r2.isActive ? "Ho\u1EA1t \u0111\u1ED9ng" : "T\u1EAFt", " ");
  }
}
function VoucherManagementComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, VoucherManagementComponent_Conditional_60_For_1_Template, 44, 20, "tr", null, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.vouchers());
  }
}
function VoucherManagementComponent_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "button", 38);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_61_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.currentPage() - 1));
    });
    \u0275\u0275elementStart(2, "span", 3);
    \u0275\u0275text(3, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 38);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_61_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.currentPage() + 1));
    });
    \u0275\u0275elementStart(7, "span", 3);
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Trang ", ctx_r2.currentPage(), " / ", ctx_r2.totalPages(), "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === ctx_r2.totalPages());
  }
}
function VoucherManagementComponent_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_62_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 40);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_62_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 41)(3, "h2")(4, "span", 3);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 42);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_62_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(8, "span", 3);
    \u0275\u0275text(9, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 43)(11, "div", 44)(12, "div", 45)(13, "label", 46);
    \u0275\u0275text(14, "M\xE3 voucher *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 47);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.code, $event) || (ctx_r2.editVoucher.code = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 45)(17, "label", 46);
    \u0275\u0275text(18, "T\xEAn voucher *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 48);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.name, $event) || (ctx_r2.editVoucher.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 45)(21, "label", 46);
    \u0275\u0275text(22, "M\xF4 t\u1EA3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "textarea", 49);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_textarea_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.description, $event) || (ctx_r2.editVoucher.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 44)(25, "div", 45)(26, "label", 46);
    \u0275\u0275text(27, "Lo\u1EA1i gi\u1EA3m gi\xE1 *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "select", 50);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_select_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.type, $event) || (ctx_r2.editVoucher.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(29, "option", 51);
    \u0275\u0275text(30, "Gi\u1EA3m theo %");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "option", 52);
    \u0275\u0275text(32, "Gi\u1EA3m s\u1ED1 ti\u1EC1n c\u1ED1 \u0111\u1ECBnh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "option", 53);
    \u0275\u0275text(34, "Mi\u1EC5n ph\xED v\u1EADn chuy\u1EC3n");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 45)(36, "label", 46);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "input", 54);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_38_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.value, $event) || (ctx_r2.editVoucher.value = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 44)(40, "div", 45)(41, "label", 46);
    \u0275\u0275text(42, "\u0110\u01A1n t\u1ED1i thi\u1EC3u (VN\u0110)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "input", 55);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.minOrderAmount, $event) || (ctx_r2.editVoucher.minOrderAmount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 45)(45, "label", 46);
    \u0275\u0275text(46, "Gi\u1EA3m t\u1ED1i \u0111a (VN\u0110)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "input", 56);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_47_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.maxDiscountAmount, $event) || (ctx_r2.editVoucher.maxDiscountAmount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(48, "div", 44)(49, "div", 45)(50, "label", 46);
    \u0275\u0275text(51, "Gi\u1EDBi h\u1EA1n t\u1ED5ng l\u01B0\u1EE3t d\xF9ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "input", 57);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_52_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.usageLimit, $event) || (ctx_r2.editVoucher.usageLimit = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 45)(54, "label", 46);
    \u0275\u0275text(55, "Gi\u1EDBi h\u1EA1n/ng\u01B0\u1EDDi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_56_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.userUsageLimit, $event) || (ctx_r2.editVoucher.userUsageLimit = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "div", 44)(58, "div", 45)(59, "label", 46);
    \u0275\u0275text(60, "Ng\xE0y b\u1EAFt \u0111\u1EA7u *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_61_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.startDateStr, $event) || (ctx_r2.startDateStr = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 45)(63, "label", 46);
    \u0275\u0275text(64, "Ng\xE0y k\u1EBFt th\xFAc *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_65_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.endDateStr, $event) || (ctx_r2.endDateStr = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(66, "div", 45)(67, "label", 60)(68, "input", 61);
    \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Conditional_62_Template_input_ngModelChange_68_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editVoucher.isActive, $event) || (ctx_r2.editVoucher.isActive = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(69, " K\xEDch ho\u1EA1t ngay ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(70, "div", 62)(71, "button", 63);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_62_Template_button_click_71_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(72, "H\u1EE7y");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "button", 64);
    \u0275\u0275listener("click", function VoucherManagementComponent_Conditional_62_Template_button_click_73_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveVoucher());
    });
    \u0275\u0275text(74);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.isEditMode ? "edit" : "add_circle");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isEditMode ? "Ch\u1EC9nh s\u1EEDa voucher" : "Th\xEAm voucher m\u1EDBi", " ");
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.code);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.description);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.type);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" Gi\xE1 tr\u1ECB * ", ctx_r2.editVoucher.type === "percentage" ? "(%)" : "(VN\u0110)", " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.value);
    \u0275\u0275property("placeholder", ctx_r2.editVoucher.type === "percentage" ? "VD: 50" : "VD: 100000")("disabled", ctx_r2.editVoucher.type === "free_shipping");
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.minOrderAmount);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.maxDiscountAmount);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.usageLimit);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.userUsageLimit);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.startDateStr);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.endDateStr);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editVoucher.isActive);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r2.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.saving ? "\u0110ang l\u01B0u..." : ctx_r2.isEditMode ? "C\u1EADp nh\u1EADt" : "Th\xEAm voucher", " ");
  }
}
var VoucherManagementComponent = class _VoucherManagementComponent {
  constructor(voucherService) {
    this.voucherService = voucherService;
    this.vouchers = signal([]);
    this.loading = signal(true);
    this.currentPage = signal(1);
    this.totalPages = signal(1);
    this.searchQuery = "";
    this.showModal = false;
    this.isEditMode = false;
    this.saving = false;
    this.editingVoucherId = null;
    this.editVoucher = this.getEmptyVoucher();
    this.startDateStr = "";
    this.endDateStr = "";
  }
  ngOnInit() {
    this.loadVouchers();
  }
  getEmptyVoucher() {
    return {
      code: "",
      name: "",
      description: "",
      type: "percentage",
      value: 0,
      minOrderAmount: 0,
      maxDiscountAmount: void 0,
      usageLimit: 100,
      userUsageLimit: 1,
      isActive: true
    };
  }
  loadVouchers() {
    this.loading.set(true);
    this.voucherService.getAll({
      page: this.currentPage(),
      limit: 10,
      search: this.searchQuery || void 0
    }).subscribe({
      next: (response) => {
        this.vouchers.set(response.data);
        this.totalPages.set(response.meta?.totalPages || 1);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
  goToPage(page) {
    this.currentPage.set(page);
    this.loadVouchers();
  }
  // ========== Stats ==========
  getActiveCount() {
    return this.vouchers().filter((v) => v.isActive && new Date(v.endDate) >= /* @__PURE__ */ new Date()).length;
  }
  getExpiredCount() {
    return this.vouchers().filter((v) => new Date(v.endDate) < /* @__PURE__ */ new Date()).length;
  }
  getUsagePercent(v) {
    if (!v.usageLimit)
      return 0;
    return Math.min(100, v.usedCount / v.usageLimit * 100);
  }
  // ========== Type Label ==========
  getTypeLabel(type) {
    switch (type) {
      case "percentage":
        return "Ph\u1EA7n tr\u0103m";
      case "fixed_amount":
        return "S\u1ED1 ti\u1EC1n";
      case "free_shipping":
        return "Free Ship";
      default:
        return type;
    }
  }
  // ========== Modal ==========
  openAddModal() {
    this.isEditMode = false;
    this.editingVoucherId = null;
    this.editVoucher = this.getEmptyVoucher();
    this.startDateStr = this.toLocalDatetime(/* @__PURE__ */ new Date());
    const nextMonth = /* @__PURE__ */ new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    this.endDateStr = this.toLocalDatetime(nextMonth);
    this.showModal = true;
  }
  openEditModal(voucher) {
    this.isEditMode = true;
    this.editingVoucherId = voucher.id;
    this.editVoucher = __spreadValues({}, voucher);
    this.startDateStr = this.toLocalDatetime(new Date(voucher.startDate));
    this.endDateStr = this.toLocalDatetime(new Date(voucher.endDate));
    this.showModal = true;
  }
  closeModal() {
    this.showModal = false;
    this.editVoucher = this.getEmptyVoucher();
  }
  saveVoucher() {
    if (!this.editVoucher.code || !this.editVoucher.name) {
      alert("Vui l\xF2ng nh\u1EADp m\xE3 v\xE0 t\xEAn voucher");
      return;
    }
    if (!this.startDateStr || !this.endDateStr) {
      alert("Vui l\xF2ng ch\u1ECDn ng\xE0y b\u1EAFt \u0111\u1EA7u v\xE0 k\u1EBFt th\xFAc");
      return;
    }
    this.saving = true;
    const data = __spreadProps(__spreadValues({}, this.editVoucher), {
      code: this.editVoucher.code.toUpperCase(),
      startDate: new Date(this.startDateStr).toISOString(),
      endDate: new Date(this.endDateStr).toISOString()
    });
    if (this.isEditMode && this.editingVoucherId) {
      this.voucherService.update(this.editingVoucherId, data).subscribe({
        next: () => {
          this.saving = false;
          this.closeModal();
          this.loadVouchers();
          alert("C\u1EADp nh\u1EADt voucher th\xE0nh c\xF4ng!");
        },
        error: (err) => {
          this.saving = false;
          alert(err.error?.message || "\u0110\xE3 c\xF3 l\u1ED7i x\u1EA3y ra khi c\u1EADp nh\u1EADt voucher");
        }
      });
    } else {
      this.voucherService.create(data).subscribe({
        next: () => {
          this.saving = false;
          this.closeModal();
          this.loadVouchers();
          alert("Th\xEAm voucher th\xE0nh c\xF4ng!");
        },
        error: (err) => {
          this.saving = false;
          alert(err.error?.message || "\u0110\xE3 c\xF3 l\u1ED7i x\u1EA3y ra khi th\xEAm voucher");
        }
      });
    }
  }
  // ========== Toggle Active ==========
  toggleActive(voucher) {
    this.voucherService.update(voucher.id, { isActive: !voucher.isActive }).subscribe({
      next: () => this.loadVouchers(),
      error: () => alert("Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i")
    });
  }
  // ========== Delete ==========
  deleteVoucher(id) {
    if (confirm("B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a voucher n\xE0y?")) {
      this.voucherService.delete(id).subscribe({
        next: () => this.loadVouchers(),
        error: () => alert("Kh\xF4ng th\u1EC3 x\xF3a voucher")
      });
    }
  }
  // ========== Helpers ==========
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  formatCompact(amount) {
    if (amount >= 1e6)
      return (amount / 1e6).toFixed(0) + "tr";
    if (amount >= 1e3)
      return (amount / 1e3).toFixed(0) + "k";
    return amount.toLocaleString("vi-VN") + "\u0111";
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  }
  /** Chuyển Date → string cho input datetime-local */
  toLocalDatetime(date) {
    const d = new Date(date);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  }
  static {
    this.\u0275fac = function VoucherManagementComponent_Factory(t) {
      return new (t || _VoucherManagementComponent)(\u0275\u0275directiveInject(VoucherService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VoucherManagementComponent, selectors: [["app-voucher-management"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 63, vars: 7, consts: [[1, "voucher-management"], [1, "toolbar"], [1, "search-box"], [1, "material-icons"], ["type", "text", "placeholder", "T\xECm ki\u1EBFm voucher...", 3, "ngModelChange", "keyup.enter", "ngModel"], [1, "btn", "btn-primary", 3, "click"], [1, "stats-row"], [1, "stat-card"], [1, "material-icons", "stat-icon", "total"], [1, "stat-value"], [1, "stat-label"], [1, "material-icons", "stat-icon", "active"], [1, "material-icons", "stat-icon", "expired"], [1, "table-container"], [1, "data-table"], [1, "pagination"], [1, "modal-overlay"], ["colspan", "9", 1, "loading-cell"], ["colspan", "9", 1, "empty-cell"], [1, "material-icons", "empty-icon"], [1, "voucher-code"], [1, "voucher-name"], [1, "voucher-desc"], [1, "type-badge"], [1, "value-display"], [1, "usage-display"], [1, "usage-count"], [1, "usage-bar"], [1, "usage-fill"], [1, "date-range"], [1, "date-sep"], [1, "status-toggle", 3, "click", "title"], [1, "toggle-dot"], [1, "actions"], ["title", "S\u1EEDa", 1, "action-btn", "edit", 3, "click"], ["title", "X\xF3a", 1, "action-btn", "delete", 3, "click"], [1, "value-main"], [1, "value-sub"], [1, "btn", "btn-secondary", "btn-sm", 3, "click", "disabled"], [1, "modal-overlay", 3, "click"], [1, "modal", 3, "click"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "form-row"], [1, "form-group"], [1, "form-label"], ["type", "text", "placeholder", "VD: SALE50", 1, "form-control", 2, "text-transform", "uppercase", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "VD: Gi\u1EA3m 50% \u0111\u01A1n h\xE0ng", 1, "form-control", 3, "ngModelChange", "ngModel"], ["rows", "2", "placeholder", "M\xF4 t\u1EA3 chi ti\u1EBFt voucher...", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "percentage"], ["value", "fixed_amount"], ["value", "free_shipping"], ["type", "number", 1, "form-control", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], ["type", "number", "placeholder", "0", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "Kh\xF4ng gi\u1EDBi h\u1EA1n", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "VD: 100", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "VD: 1", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "datetime-local", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "checkbox-label"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "modal-footer"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", "btn-primary", 3, "click", "disabled"]], template: function VoucherManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "input", 4);
        \u0275\u0275twoWayListener("ngModelChange", function VoucherManagementComponent_Template_input_ngModelChange_5_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
          return $event;
        });
        \u0275\u0275listener("keyup.enter", function VoucherManagementComponent_Template_input_keyup_enter_5_listener() {
          return ctx.loadVouchers();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "button", 5);
        \u0275\u0275listener("click", function VoucherManagementComponent_Template_button_click_6_listener() {
          return ctx.openAddModal();
        });
        \u0275\u0275elementStart(7, "span", 3);
        \u0275\u0275text(8, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275text(9, " Th\xEAm voucher ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "span", 8);
        \u0275\u0275text(13, "confirmation_number");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div")(15, "div", 9);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 10);
        \u0275\u0275text(18, "T\u1ED5ng voucher");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(19, "div", 7)(20, "span", 11);
        \u0275\u0275text(21, "check_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div")(23, "div", 9);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 10);
        \u0275\u0275text(26, "\u0110ang ho\u1EA1t \u0111\u1ED9ng");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(27, "div", 7)(28, "span", 12);
        \u0275\u0275text(29, "schedule");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "div")(31, "div", 9);
        \u0275\u0275text(32);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "div", 10);
        \u0275\u0275text(34, "\u0110\xE3 h\u1EBFt h\u1EA1n");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(35, "div", 13)(36, "table", 14)(37, "thead")(38, "tr")(39, "th");
        \u0275\u0275text(40, "ID");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "th");
        \u0275\u0275text(42, "M\xE3");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "th");
        \u0275\u0275text(44, "T\xEAn voucher");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "th");
        \u0275\u0275text(46, "Lo\u1EA1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "th");
        \u0275\u0275text(48, "Gi\xE1 tr\u1ECB");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "th");
        \u0275\u0275text(50, "S\u1EED d\u1EE5ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(51, "th");
        \u0275\u0275text(52, "Th\u1EDDi h\u1EA1n");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "th");
        \u0275\u0275text(54, "Tr\u1EA1ng th\xE1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(55, "th");
        \u0275\u0275text(56, "Thao t\xE1c");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(57, "tbody");
        \u0275\u0275template(58, VoucherManagementComponent_Conditional_58_Template, 3, 0, "tr")(59, VoucherManagementComponent_Conditional_59_Template, 6, 0)(60, VoucherManagementComponent_Conditional_60_Template, 2, 0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(61, VoucherManagementComponent_Conditional_61_Template, 9, 4, "div", 15)(62, VoucherManagementComponent_Conditional_62_Template, 75, 19, "div", 16);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.vouchers().length);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.getActiveCount());
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.getExpiredCount());
        \u0275\u0275advance(26);
        \u0275\u0275conditional(58, ctx.loading() ? 58 : ctx.vouchers().length === 0 ? 59 : 60);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(61, ctx.totalPages() > 1 ? 61 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(62, ctx.showModal ? 62 : -1);
      }
    }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n.toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: white;\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  padding: 0 12px;\n  width: 300px;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 10px;\n  border: none;\n  outline: none;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n  margin-bottom: 24px;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 20px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.stat-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n}\n.stat-icon.total[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.stat-icon.active[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.stat-icon.expired[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.stat-value[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text-primary);\n}\n.stat-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-secondary);\n}\n.table-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border-color);\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  font-weight: 600;\n  font-size: 12px;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.voucher-code[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #eef2ff,\n      #e0e7ff);\n  color: #4338ca;\n  padding: 4px 10px;\n  border-radius: 6px;\n  font-weight: 700;\n  font-size: 12px;\n  letter-spacing: 0.5px;\n  font-family: "Roboto Mono", monospace;\n}\n.voucher-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 14px;\n}\n.voucher-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-light);\n  margin-top: 2px;\n  max-width: 200px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.type-badge[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.type-badge.type-percentage[_ngcontent-%COMP%] {\n  background: rgba(249, 115, 22, 0.1);\n  color: #ea580c;\n}\n.type-badge.type-fixed_amount[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #2563eb;\n}\n.type-badge.type-free_shipping[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #059669;\n}\n.value-display[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.value-main[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n  color: var(--text-primary);\n}\n.value-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-secondary);\n}\n.usage-display[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 80px;\n}\n.usage-count[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n}\n.usage-bar[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4px;\n  background: #e5e7eb;\n  border-radius: 2px;\n  overflow: hidden;\n}\n.usage-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #3b82f6,\n      #6366f1);\n  border-radius: 2px;\n  transition: width 0.3s;\n}\n.date-range[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12px;\n  color: var(--text-secondary);\n}\n.date-sep[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 10px;\n}\n.status-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 14px;\n  border-radius: 20px;\n  border: none;\n  cursor: pointer;\n  font-size: 12px;\n  font-weight: 500;\n  transition: all 0.2s;\n}\n.status-toggle.active[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #059669;\n}\n.status-toggle.inactive[_ngcontent-%COMP%] {\n  background: rgba(107, 114, 128, 0.1);\n  color: #6b7280;\n}\n.toggle-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  transition: background 0.2s;\n}\n.status-toggle.active[_ngcontent-%COMP%]   .toggle-dot[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.status-toggle.inactive[_ngcontent-%COMP%]   .toggle-dot[_ngcontent-%COMP%] {\n  background: #9ca3af;\n}\n.status-toggle[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s;\n}\n.action-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.action-btn.edit[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.1);\n  color: var(--primary);\n}\n.action-btn.edit[_ngcontent-%COMP%]:hover {\n  background: rgba(37, 99, 235, 0.2);\n}\n.action-btn.delete[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n}\n.action-btn.delete[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.2);\n}\n.loading-cell[_ngcontent-%COMP%], .empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px !important;\n  color: var(--text-secondary);\n}\n.empty-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  color: var(--text-light);\n  margin-bottom: 8px;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  margin-top: 24px;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n.modal[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  width: 100%;\n  max-width: 700px;\n  max-height: 90vh;\n  overflow-y: auto;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border-color);\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: var(--primary);\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-secondary);\n  padding: 4px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg-secondary);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 20px 24px;\n  border-top: 1px solid var(--border-color);\n}\n.checkbox-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  font-weight: 500;\n}\n.checkbox-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n/*# sourceMappingURL=voucher-management.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VoucherManagementComponent, { className: "VoucherManagementComponent", filePath: "src\\app\\features\\admin\\voucher-management\\voucher-management.component.ts", lineNumber: 691 });
})();
export {
  VoucherManagementComponent
};
//# sourceMappingURL=chunk-2FTLBLKA.js.map
