import {
  VoucherService
} from "./chunk-LSWN7YRE.js";
import {
  OrderService
} from "./chunk-UMLOQX7G.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RadioControlValueAccessor,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-PRADD63G.js";
import {
  CartService
} from "./chunk-KNDUBQVP.js";
import {
  AuthService
} from "./chunk-CYCM4AK6.js";
import {
  Router,
  RouterLink
} from "./chunk-P4B6ZKFU.js";
import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  computed,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UKAQQTWP.js";
import "./chunk-GLLL6ZVE.js";

// src/app/features/checkout/checkout.component.ts
var _forTrack0 = ($index, $item) => $item.product.id;
var _forTrack1 = ($index, $item) => $item.id;
var _c0 = () => ({ tab: "orders" });
function CheckoutComponent_Conditional_4_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "span", 19);
    \u0275\u0275text(2, "flash_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Mua ngay ");
    \u0275\u0275elementEnd();
  }
}
function CheckoutComponent_Conditional_4_For_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "img", 36);
    \u0275\u0275elementStart(2, "div", 37)(3, "span", 38);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 39);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 40);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r3.product.imageUrl || "https://via.placeholder.com/60", \u0275\u0275sanitizeUrl)("alt", item_r3.product.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r3.product.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("x", item_r3.quantity, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice((item_r3.product.salePrice || item_r3.product.price) * item_r3.quantity));
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "span", 19);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.voucherError, " ");
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275text(1, "Kh\xF4ng c\xF3 voucher kh\u1EA3 d\u1EE5ng");
    \u0275\u0275elementEnd();
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const v_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" -", v_r6.value, "% ");
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const v_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" -", ctx_r1.formatCompact(v_r6.value), " ");
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Free Ship ");
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const v_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" \u0110\u01A1n t\u1ED1i thi\u1EC3u ", ctx_r1.formatCompact(v_r6.minOrderAmount), " ");
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Template_div_click_0_listener() {
      const v_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectVoucher(v_r6));
    });
    \u0275\u0275elementStart(1, "div", 50)(2, "span", 51);
    \u0275\u0275template(3, CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Conditional_3_Template, 1, 1)(4, CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Conditional_4_Template, 1, 1)(5, CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Conditional_5_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 52)(7, "span", 53);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 54);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 55);
    \u0275\u0275template(12, CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Conditional_12_Template, 1, 1);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "span", 56);
    \u0275\u0275text(15, "chevron_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const v_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("type-" + v_r6.type);
    \u0275\u0275advance();
    \u0275\u0275conditional(3, v_r6.type === "percentage" ? 3 : v_r6.type === "fixed_amount" ? 4 : 5);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(v_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(v_r6.code);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(12, v_r6.minOrderAmount > 0 ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 HSD: ", ctx_r1.formatShortDate(v_r6.endDate), " ");
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275template(1, CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_Conditional_1_Template, 2, 0, "div", 47);
    \u0275\u0275repeaterCreate(2, CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_For_3_Template, 16, 7, "div", 48, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(1, ctx_r1.availableVouchers().length === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.availableVouchers());
  }
}
function CheckoutComponent_Conditional_4_Conditional_93_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Conditional_93_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.voucherCode, $event) || (ctx_r1.voucherCode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 43);
    \u0275\u0275listener("click", function CheckoutComponent_Conditional_4_Conditional_93_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.applyVoucher());
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(4, CheckoutComponent_Conditional_4_Conditional_93_Conditional_4_Template, 4, 1, "div", 44);
    \u0275\u0275elementStart(5, "button", 45);
    \u0275\u0275listener("click", function CheckoutComponent_Conditional_4_Conditional_93_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleVoucherList());
    });
    \u0275\u0275elementStart(6, "span", 19);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, CheckoutComponent_Conditional_4_Conditional_93_Conditional_9_Template, 4, 1, "div", 46);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.voucherCode);
    \u0275\u0275property("disabled", ctx_r1.voucherLoading);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.voucherCode || ctx_r1.voucherLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.voucherLoading ? "..." : "\xC1p d\u1EE5ng", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(4, ctx_r1.voucherError ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.showVoucherList ? "expand_less" : "expand_more");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r1.showVoucherList ? "\u1EA8n" : "Xem", " voucher kh\u1EA3 d\u1EE5ng (", ctx_r1.availableVouchers().length, ") ");
    \u0275\u0275advance();
    \u0275\u0275conditional(9, ctx_r1.showVoucherList ? 9 : -1);
  }
}
function CheckoutComponent_Conditional_4_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 57)(1, "div", 58)(2, "span", 59);
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "span", 60);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 61);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "button", 62);
    \u0275\u0275listener("click", function CheckoutComponent_Conditional_4_Conditional_94_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeVoucher());
    });
    \u0275\u0275elementStart(10, "span", 19);
    \u0275\u0275text(11, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.appliedVoucher().voucher.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.appliedVoucher().message);
  }
}
function CheckoutComponent_Conditional_4_Conditional_100_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "span");
    \u0275\u0275text(2, "Gi\u1EA3m gi\xE1 voucher");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 63);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", ctx_r1.formatPrice(ctx_r1.appliedVoucher().discountAmount), "");
  }
}
function CheckoutComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "h2");
    \u0275\u0275text(3, "Th\xF4ng tin giao h\xE0ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "form", 4);
    \u0275\u0275listener("ngSubmit", function CheckoutComponent_Conditional_4_Template_form_ngSubmit_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.placeOrder());
    });
    \u0275\u0275elementStart(5, "div", 5)(6, "label", 6);
    \u0275\u0275text(7, "H\u1ECD t\xEAn *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 7);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.shippingName, $event) || (ctx_r1.orderData.shippingName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 5)(10, "label", 6);
    \u0275\u0275text(11, "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 8);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.shippingPhone, $event) || (ctx_r1.orderData.shippingPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 5)(14, "label", 6);
    \u0275\u0275text(15, "\u0110\u1ECBa ch\u1EC9 *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "textarea", 9);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_textarea_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.shippingAddress, $event) || (ctx_r1.orderData.shippingAddress = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 10)(18, "div", 5)(19, "label", 6);
    \u0275\u0275text(20, "T\u1EC9nh/Th\xE0nh ph\u1ED1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 11);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.shippingCity, $event) || (ctx_r1.orderData.shippingCity = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 5)(23, "label", 6);
    \u0275\u0275text(24, "Qu\u1EADn/Huy\u1EC7n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 12);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.shippingDistrict, $event) || (ctx_r1.orderData.shippingDistrict = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 5)(27, "label", 6);
    \u0275\u0275text(28, "Ghi ch\xFA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "textarea", 13);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_textarea_ngModelChange_29_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.notes, $event) || (ctx_r1.orderData.notes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "h2");
    \u0275\u0275text(31, "Ph\u01B0\u01A1ng th\u1EE9c thanh to\xE1n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 14)(33, "label", 15)(34, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_input_ngModelChange_34_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.paymentMethod, $event) || (ctx_r1.orderData.paymentMethod = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 17)(36, "span", 18)(37, "span", 19);
    \u0275\u0275text(38, "local_shipping");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "span")(40, "strong");
    \u0275\u0275text(41, "Thanh to\xE1n khi nh\u1EADn h\xE0ng (COD)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "small");
    \u0275\u0275text(43, "Thanh to\xE1n b\u1EB1ng ti\u1EC1n m\u1EB7t khi nh\u1EADn h\xE0ng");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(44, "label", 15)(45, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_input_ngModelChange_45_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.paymentMethod, $event) || (ctx_r1.orderData.paymentMethod = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span", 17)(47, "span", 21)(48, "span", 19);
    \u0275\u0275text(49, "account_balance");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "span")(51, "strong");
    \u0275\u0275text(52, "Chuye\u0309n khoa\u0309n nga\u0302n ha\u0300ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "small");
    \u0275\u0275text(54, "Qu\xE9t m\xE3 QR VietQR sau khi \u0111\u1EB7t h\xE0ng");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(55, "label", 15)(56, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_input_ngModelChange_56_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.paymentMethod, $event) || (ctx_r1.orderData.paymentMethod = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span", 17)(58, "span", 23)(59, "span", 19);
    \u0275\u0275text(60, "credit_card");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "span")(62, "strong");
    \u0275\u0275text(63, "VNPay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "small");
    \u0275\u0275text(65, "Thanh to\xE1n qua VNPay \u2014 ATM, Th\u1EBB qu\u1ED1c t\u1EBF, QR Code");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "span", 24);
    \u0275\u0275text(67, "Popular");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(68, "label", 15)(69, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_4_Template_input_ngModelChange_69_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.orderData.paymentMethod, $event) || (ctx_r1.orderData.paymentMethod = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "span", 17)(71, "span", 26)(72, "span", 19);
    \u0275\u0275text(73, "account_balance_wallet");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "span")(75, "strong");
    \u0275\u0275text(76, "V\xED MoMo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "small");
    \u0275\u0275text(78, "Thanh to\xE1n qua \u1EE9ng d\u1EE5ng MoMo");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(79, "button", 27);
    \u0275\u0275text(80);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(81, "div", 28)(82, "h2");
    \u0275\u0275text(83, "\u0110\u01A1n h\xE0ng c\u1EE7a b\u1EA1n");
    \u0275\u0275elementEnd();
    \u0275\u0275template(84, CheckoutComponent_Conditional_4_Conditional_84_Template, 4, 0, "div", 29);
    \u0275\u0275elementStart(85, "div", 30);
    \u0275\u0275repeaterCreate(86, CheckoutComponent_Conditional_4_For_87_Template, 9, 5, "div", 31, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "div", 32)(89, "h3")(90, "span", 19);
    \u0275\u0275text(91, "local_offer");
    \u0275\u0275elementEnd();
    \u0275\u0275text(92, " M\xE3 gi\u1EA3m gi\xE1 ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(93, CheckoutComponent_Conditional_4_Conditional_93_Template, 10, 9)(94, CheckoutComponent_Conditional_4_Conditional_94_Template, 12, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(95, "div", 33)(96, "span");
    \u0275\u0275text(97, "T\u1EA1m t\xEDnh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "span");
    \u0275\u0275text(99);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(100, CheckoutComponent_Conditional_4_Conditional_100_Template, 5, 1, "div", 34);
    \u0275\u0275elementStart(101, "div", 33)(102, "span");
    \u0275\u0275text(103, "Ph\xED v\u1EADn chuy\u1EC3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "span");
    \u0275\u0275text(105);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(106, "div", 35)(107, "span");
    \u0275\u0275text(108, "T\u1ED5ng c\u1ED9ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(109, "span");
    \u0275\u0275text(110);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.shippingName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.shippingPhone);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.shippingAddress);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.shippingCity);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.shippingDistrict);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.notes);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.paymentMethod);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.paymentMethod);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.paymentMethod);
    \u0275\u0275advance(13);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.orderData.paymentMethod);
    \u0275\u0275advance(10);
    \u0275\u0275property("disabled", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loading ? "\u0110ang x\u1EED l\xFD..." : "\u0110\u1EB7t h\xE0ng", " ");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(84, ctx_r1.cartService.buyNowMode() ? 84 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.checkoutItems());
    \u0275\u0275advance(7);
    \u0275\u0275conditional(93, !ctx_r1.appliedVoucher() ? 93 : 94);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.checkoutSubtotal()));
    \u0275\u0275advance();
    \u0275\u0275conditional(100, ctx_r1.appliedVoucher() ? 100 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.shippingFee));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.finalTotal()));
  }
}
function CheckoutComponent_Conditional_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "h3")(2, "span", 19);
    \u0275\u0275text(3, "qr_code_scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " H\u01B0\u1EDBng d\u1EABn thanh to\xE1n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Vui l\xF2ng qu\xE9t m\xE3 QR d\u01B0\u1EDBi \u0111\xE2y ho\u1EB7c chuy\u1EC3n kho\u1EA3n theo th\xF4ng tin b\xEAn c\u1EA1nh \u0111\u1EC3 ho\xE0n t\u1EA5t \u0111\u01A1n h\xE0ng.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 71)(8, "div", 72);
    \u0275\u0275element(9, "img", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 74)(11, "div", 75)(12, "span", 76);
    \u0275\u0275text(13, "Ng\xE2n h\xE0ng:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 77);
    \u0275\u0275text(15, "MB Bank");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 75)(17, "span", 76);
    \u0275\u0275text(18, "Ch\u1EE7 t\xE0i kho\u1EA3n:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 77);
    \u0275\u0275text(20, "NGUYEN VAN B");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 75)(22, "span", 76);
    \u0275\u0275text(23, "S\u1ED1 t\xE0i kho\u1EA3n:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 78);
    \u0275\u0275text(25, "0327488620");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 75)(27, "span", 76);
    \u0275\u0275text(28, "S\u1ED1 ti\u1EC1n:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 79);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 75)(32, "span", 76);
    \u0275\u0275text(33, "N\u1ED9i dung CK:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 80);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 81)(37, "span", 19);
    \u0275\u0275text(38, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "small");
    \u0275\u0275text(40, "\u0110\u01A1n h\xE0ng s\u1EBD \u0111\u01B0\u1EE3c x\u1EED l\xFD t\u1EF1 \u0111\u1ED9ng sau khi ch\xFAng t\xF4i nh\u1EADn \u0111\u01B0\u1EE3c thanh to\xE1n.");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(9);
    \u0275\u0275property("src", "https://img.vietqr.io/image/mbbank-0327488620-compact.png?amount=" + (ctx_r1.createdOrder == null ? null : ctx_r1.createdOrder.totalAmount) + "&addInfo=" + (ctx_r1.createdOrder == null ? null : ctx_r1.createdOrder.orderCode) + "&accountName=NGUYEN%20VAN%20B", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(21);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice((ctx_r1.createdOrder == null ? null : ctx_r1.createdOrder.totalAmount) || 0));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.createdOrder == null ? null : ctx_r1.createdOrder.orderCode);
  }
}
function CheckoutComponent_Conditional_5_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82)(1, "span", 19);
    \u0275\u0275text(2, "local_shipping");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Ch\xFAng t\xF4i s\u1EBD s\u1EDBm li\xEAn h\u1EC7 v\u1EDBi b\u1EA1n \u0111\u1EC3 x\xE1c nh\u1EADn \u0111\u01A1n h\xE0ng v\xE0 ti\u1EBFn h\xE0nh giao h\xE0ng.");
    \u0275\u0275elementEnd()();
  }
}
function CheckoutComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "span", 65);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "\u0110\u1EB7t h\xE0ng th\xE0nh c\xF4ng!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 66);
    \u0275\u0275text(6, "C\u1EA3m \u01A1n b\u1EA1n \u0111\xE3 mua s\u1EAFm t\u1EA1i PhoneShop. M\xE3 \u0111\u01A1n h\xE0ng c\u1EE7a b\u1EA1n l\xE0: ");
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, CheckoutComponent_Conditional_5_Conditional_9_Template, 41, 3, "div", 67)(10, CheckoutComponent_Conditional_5_Conditional_10_Template, 5, 0);
    \u0275\u0275elementStart(11, "div", 68)(12, "button", 69);
    \u0275\u0275text(13, "Xem \u0111\u01A1n h\xE0ng c\u1EE7a t\xF4i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 70);
    \u0275\u0275text(15, "Ti\u1EBFp t\u1EE5c mua s\u1EAFm");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.createdOrder == null ? null : ctx_r1.createdOrder.orderCode);
    \u0275\u0275advance();
    \u0275\u0275conditional(9, (ctx_r1.createdOrder == null ? null : ctx_r1.createdOrder.paymentMethod) === "bank_transfer" ? 9 : 10);
    \u0275\u0275advance(3);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(3, _c0));
  }
}
var CheckoutComponent = class _CheckoutComponent {
  constructor(cartService, orderService, authService, voucherService, router, http) {
    this.cartService = cartService;
    this.orderService = orderService;
    this.authService = authService;
    this.voucherService = voucherService;
    this.router = router;
    this.http = http;
    this.loading = false;
    this.orderSuccess = false;
    this.createdOrder = null;
    this.apiUrl = "";
    this.voucherCode = "";
    this.voucherLoading = false;
    this.voucherError = "";
    this.appliedVoucher = signal(null);
    this.showVoucherList = false;
    this.availableVouchers = signal([]);
    this.orderData = {
      shippingName: "",
      shippingPhone: "",
      shippingAddress: "",
      shippingCity: "",
      shippingDistrict: "",
      paymentMethod: "cod",
      notes: ""
      // Ghi chú
    };
    this.checkoutItems = computed(() => {
      if (this.cartService.buyNowMode()) {
        const item = this.cartService.getBuyNowItem();
        return item ? [item] : [];
      }
      return this.cartService.cartItems();
    });
    this.checkoutSubtotal = computed(() => {
      if (this.cartService.buyNowMode())
        return this.cartService.buyNowSubtotal();
      return this.cartService.subtotal();
    });
    this.shippingFee = 3e4;
    this.finalTotal = computed(() => {
      const subtotal = this.checkoutSubtotal();
      const discount = this.appliedVoucher()?.discountAmount || 0;
      return Math.max(0, subtotal + this.shippingFee - discount);
    });
    this.apiUrl = environment.apiUrl;
    const user = this.authService.user();
    if (user) {
      this.orderData.shippingName = user.fullName;
      this.orderData.shippingPhone = user.phone || "";
      this.orderData.shippingAddress = user.address || "";
      this.orderData.shippingCity = user.city || "";
      this.orderData.shippingDistrict = user.district || "";
    }
    this.loadAvailableVouchers();
  }
  /** Load danh sách voucher khả dụng */
  loadAvailableVouchers() {
    this.voucherService.getAvailableVouchers().subscribe({
      next: (vouchers) => this.availableVouchers.set(vouchers),
      error: () => this.availableVouchers.set([])
    });
  }
  /** Áp dụng mã voucher */
  applyVoucher() {
    if (!this.voucherCode.trim())
      return;
    this.voucherLoading = true;
    this.voucherError = "";
    this.voucherService.validateVoucher(this.voucherCode.trim(), this.checkoutSubtotal()).subscribe({
      next: (result) => {
        this.appliedVoucher.set(result);
        this.voucherError = "";
        this.voucherLoading = false;
        this.showVoucherList = false;
      },
      error: (err) => {
        this.voucherError = err.error?.message || "M\xE3 voucher kh\xF4ng h\u1EE3p l\u1EC7";
        this.voucherLoading = false;
      }
    });
  }
  /** Chọn voucher từ danh sách */
  selectVoucher(voucher) {
    this.voucherCode = voucher.code;
    this.applyVoucher();
  }
  /** Xóa voucher đã áp dụng */
  removeVoucher() {
    this.appliedVoucher.set(null);
    this.voucherCode = "";
    this.voucherError = "";
  }
  /** Toggle hiển thị danh sách voucher */
  toggleVoucherList() {
    this.showVoucherList = !this.showVoucherList;
  }
  placeOrder() {
    if (!this.orderData.shippingName || !this.orderData.shippingPhone || !this.orderData.shippingAddress) {
      alert("Vui l\xF2ng \u0111i\u1EC1n \u0111\u1EA7y \u0111\u1EE7 th\xF4ng tin giao h\xE0ng");
      return;
    }
    const items = this.checkoutItems();
    if (items.length === 0) {
      alert("Kh\xF4ng c\xF3 s\u1EA3n ph\u1EA9m n\xE0o \u0111\u1EC3 thanh to\xE1n");
      return;
    }
    this.loading = true;
    const isBuyNowMode = this.cartService.buyNowMode();
    const orderDto = {
      items: items.map((item) => ({ productId: item.product.id, quantity: item.quantity })),
      shippingName: this.orderData.shippingName,
      shippingPhone: this.orderData.shippingPhone,
      shippingAddress: this.orderData.shippingAddress,
      shippingCity: this.orderData.shippingCity,
      shippingDistrict: this.orderData.shippingDistrict,
      paymentMethod: this.orderData.paymentMethod,
      notes: this.orderData.notes,
      shippingFee: this.shippingFee
    };
    const currentVoucher = this.appliedVoucher();
    if (currentVoucher) {
      orderDto.voucherCode = currentVoucher.voucher.code;
    }
    this.orderService.createOrder(orderDto).subscribe({
      next: (order) => {
        if (isBuyNowMode) {
          this.cartService.clearBuyNowItem();
        } else {
          this.cartService.clearCart();
        }
        this.createdOrder = order;
        this.loading = false;
        const method = this.orderData.paymentMethod;
        if (method === "vnpay" || method === "momo") {
          this.initiateOnlinePayment(order.id, method);
        } else {
          this.orderSuccess = true;
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
      error: (err) => {
        this.loading = false;
        alert("\u0110\xE3 c\xF3 l\u1ED7i x\u1EA3y ra. Vui l\xF2ng th\u1EED l\u1EA1i.");
      }
    });
  }
  /** Khởi tạo thanh toán online VNPay/MoMo */
  initiateOnlinePayment(orderId, provider) {
    const returnUrl = `${window.location.origin}/account?tab=orders`;
    const endpoint = provider === "vnpay" ? `/payments/vnpay/create-url` : `/payments/momo/create`;
    this.http.post(`${this.apiUrl}${endpoint}`, { orderId, returnUrl }).subscribe({
      next: (res) => {
        if (res?.paymentUrl) {
          window.location.href = res.paymentUrl;
        } else {
          this.orderSuccess = true;
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
      error: () => {
        this.orderSuccess = true;
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }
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
  formatShortDate(date) {
    return new Date(date).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
  }
  static {
    this.\u0275fac = function CheckoutComponent_Factory(t) {
      return new (t || _CheckoutComponent)(\u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(OrderService), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(VoucherService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HttpClient));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckoutComponent, selectors: [["app-checkout"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 1, consts: [[1, "checkout-page"], [1, "container"], [1, "checkout-layout"], [1, "checkout-form"], [3, "ngSubmit"], [1, "form-group"], [1, "form-label"], ["type", "text", "name", "name", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "tel", "name", "phone", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "address", "rows", "3", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-row"], ["type", "text", "name", "city", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "district", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "notes", "rows", "2", "placeholder", "Ghi ch\xFA v\u1EC1 \u0111\u01A1n h\xE0ng...", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "payment-methods"], [1, "payment-option"], ["type", "radio", "name", "payment", "value", "cod", 3, "ngModelChange", "ngModel"], [1, "payment-label"], [1, "payment-icon-wrap", "cod"], [1, "material-icons"], ["type", "radio", "name", "payment", "value", "bank_transfer", 3, "ngModelChange", "ngModel"], [1, "payment-icon-wrap", "bank"], ["type", "radio", "name", "payment", "value", "vnpay", 3, "ngModelChange", "ngModel"], [1, "payment-icon-wrap", "vnpay"], [1, "payment-badge"], ["type", "radio", "name", "payment", "value", "momo", 3, "ngModelChange", "ngModel"], [1, "payment-icon-wrap", "momo"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 3, "disabled"], [1, "order-summary"], [1, "buy-now-badge"], [1, "order-items"], [1, "order-item"], [1, "voucher-section"], [1, "summary-row"], [1, "summary-row", "discount-row"], [1, "summary-row", "total"], [3, "src", "alt"], [1, "item-info"], [1, "name"], [1, "qty"], [1, "price"], [1, "voucher-input-row"], ["type", "text", "placeholder", "Nh\u1EADp m\xE3 voucher...", 1, "form-control", "voucher-input", 3, "ngModelChange", "ngModel", "disabled"], ["type", "button", 1, "btn", "btn-primary", "voucher-apply-btn", 3, "click", "disabled"], [1, "voucher-error"], ["type", "button", 1, "voucher-list-toggle", 3, "click"], [1, "voucher-list"], [1, "voucher-empty"], [1, "voucher-card"], [1, "voucher-card", 3, "click"], [1, "voucher-card-left"], [1, "voucher-badge"], [1, "voucher-card-right"], [1, "voucher-card-name"], [1, "voucher-card-code"], [1, "voucher-card-condition"], [1, "material-icons", "voucher-card-arrow"], [1, "voucher-applied"], [1, "voucher-applied-info"], [1, "material-icons", "voucher-check"], [1, "voucher-applied-code"], [1, "voucher-applied-msg"], ["type", "button", 1, "voucher-remove-btn", 3, "click"], [1, "discount-amount"], [1, "success-view", "fade-in"], [1, "material-icons", "success-icon"], [1, "subtitle"], [1, "bank-transfer-info"], [1, "success-actions"], ["routerLink", "/account", 1, "btn", "btn-primary", 3, "queryParams"], ["routerLink", "/products", 1, "btn", "btn-secondary"], [1, "transfer-box"], [1, "qr-code"], ["alt", "QR Code Thanh To\xE1n", 3, "src"], [1, "bank-details"], [1, "detail-row"], [1, "label"], [1, "value"], [1, "value", "highlight"], [1, "value", "highlight", "price"], [1, "value", "highlight", "note"], [1, "alert", "alert-warning", "mt-2"], [1, "cod-info"]], template: function CheckoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1");
        \u0275\u0275text(3, "Thanh to\xE1n");
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, CheckoutComponent_Conditional_4_Template, 111, 18, "div", 2)(5, CheckoutComponent_Conditional_5_Template, 16, 4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275conditional(4, !ctx.orderSuccess ? 4 : 5);
      }
    }, dependencies: [RouterLink, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ["\n\n.checkout-page[_ngcontent-%COMP%] {\n  padding: 40px 0;\n}\n.checkout-page[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 700;\n  margin-bottom: 30px;\n}\n.checkout-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 400px;\n  gap: 40px;\n}\n.checkout-form[_ngcontent-%COMP%] {\n  background: white;\n  padding: 30px;\n  border-radius: var(--border-radius);\n}\n.checkout-form[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin-bottom: 20px;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.payment-methods[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-bottom: 30px;\n}\n.payment-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  border: 1px solid var(--border-color);\n  border-radius: var(--border-radius-sm);\n  cursor: pointer;\n}\n.payment-option[_ngcontent-%COMP%]:has(input:checked) {\n  border-color: var(--primary);\n  background: rgba(37, 99, 235, 0.05);\n}\n.payment-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex: 1;\n}\n.payment-label[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(2) {\n  flex: 1;\n}\n.payment-label[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n}\n.payment-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-secondary);\n}\n.payment-icon-wrap[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.payment-icon-wrap[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.payment-icon-wrap.cod[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #ea580c;\n}\n.payment-icon-wrap.bank[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: var(--primary);\n}\n.payment-icon-wrap.vnpay[_ngcontent-%COMP%] {\n  background: #fff1f2;\n  color: #e11d48;\n}\n.payment-icon-wrap.momo[_ngcontent-%COMP%] {\n  background: #fdf0ff;\n  color: #a21caf;\n}\n.payment-badge[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n  color: white;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n}\n.order-summary[_ngcontent-%COMP%] {\n  background: white;\n  padding: 24px;\n  border-radius: var(--border-radius);\n  height: fit-content;\n  position: sticky;\n  top: 90px;\n}\n.order-summary[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin-bottom: 20px;\n}\n.buy-now-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background:\n    linear-gradient(\n      135deg,\n      #f97316,\n      #ea580c);\n  color: white;\n  padding: 8px 16px;\n  border-radius: 20px;\n  font-weight: 600;\n  font-size: 14px;\n  margin-bottom: 16px;\n  width: fit-content;\n}\n.buy-now-badge[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.order-items[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.order-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border-color);\n}\n.order-item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  object-fit: cover;\n  border-radius: var(--border-radius-sm);\n}\n.order-item[_ngcontent-%COMP%]   .item-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.order-item[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 500;\n  font-size: 14px;\n}\n.order-item[_ngcontent-%COMP%]   .qty[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-secondary);\n}\n.order-item[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.voucher-section[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--border-color);\n  padding-top: 16px;\n  margin-bottom: 16px;\n}\n.voucher-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 15px;\n  font-weight: 600;\n  margin-bottom: 12px;\n  color: var(--text-primary);\n}\n.voucher-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: var(--primary);\n}\n.voucher-input-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.voucher-input[_ngcontent-%COMP%] {\n  flex: 1;\n  text-transform: uppercase;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n}\n.voucher-apply-btn[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  padding: 8px 16px !important;\n  font-size: 13px !important;\n}\n.voucher-error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 8px;\n  padding: 8px 12px;\n  background: rgba(239, 68, 68, 0.08);\n  color: var(--danger);\n  border-radius: var(--border-radius-sm);\n  font-size: 13px;\n}\n.voucher-error[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.voucher-list-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  border: none;\n  background: none;\n  color: var(--primary);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  padding: 8px 0;\n  margin-top: 4px;\n}\n.voucher-list-toggle[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.voucher-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 260px;\n  overflow-y: auto;\n  padding: 4px 0;\n}\n.voucher-empty[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 16px;\n  color: var(--text-secondary);\n  font-size: 13px;\n}\n.voucher-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  border: 1px solid var(--border-color);\n  border-radius: var(--border-radius-sm);\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.voucher-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary);\n  background: rgba(37, 99, 235, 0.03);\n}\n.voucher-card-left[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.voucher-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 60px;\n  padding: 6px 10px;\n  border-radius: 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: white;\n}\n.voucher-badge.type-percentage[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f97316,\n      #ea580c);\n}\n.voucher-badge.type-fixed_amount[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #2563eb);\n}\n.voucher-badge.type-free_shipping[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n}\n.voucher-card-right[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.voucher-card-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 13px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.voucher-card-code[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--primary);\n  font-weight: 600;\n  letter-spacing: 0.5px;\n}\n.voucher-card-condition[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-secondary);\n}\n.voucher-card-arrow[_ngcontent-%COMP%] {\n  color: var(--text-light);\n  font-size: 20px;\n}\n.voucher-applied[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px;\n  background: rgba(16, 185, 129, 0.08);\n  border: 1px solid rgba(16, 185, 129, 0.3);\n  border-radius: var(--border-radius-sm);\n}\n.voucher-applied-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.voucher-check[_ngcontent-%COMP%] {\n  color: var(--success);\n  font-size: 22px;\n}\n.voucher-applied-code[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 700;\n  font-size: 14px;\n  color: var(--text-primary);\n  letter-spacing: 0.5px;\n}\n.voucher-applied-msg[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  color: var(--success);\n  font-weight: 500;\n}\n.voucher-remove-btn[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  cursor: pointer;\n  color: var(--text-secondary);\n  padding: 4px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s;\n}\n.voucher-remove-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n}\n.discount-row[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.discount-amount[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--success);\n}\n.summary-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 10px 0;\n}\n.summary-row.total[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--border-color);\n  margin-top: 10px;\n  padding-top: 16px;\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--danger);\n}\n.success-view[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: var(--border-radius);\n  padding: 60px 40px;\n  text-align: center;\n  max-width: 800px;\n  margin: 0 auto;\n  box-shadow: var(--shadow);\n}\n.success-icon[_ngcontent-%COMP%] {\n  font-size: 80px;\n  color: var(--success);\n  margin-bottom: 20px;\n}\n.success-view[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text-primary);\n  margin-bottom: 12px;\n}\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--text-secondary);\n  margin-bottom: 40px;\n}\n.subtitle[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-size: 18px;\n}\n.bank-transfer-info[_ngcontent-%COMP%] {\n  background: var(--bg-secondary);\n  border-radius: var(--border-radius-sm);\n  padding: 30px;\n  text-align: left;\n  margin-bottom: 40px;\n}\n.bank-transfer-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 18px;\n  margin-bottom: 12px;\n  color: var(--text-primary);\n}\n.bank-transfer-info[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-bottom: 24px;\n}\n.transfer-box[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 30px;\n  align-items: center;\n  background: white;\n  padding: 24px;\n  border-radius: var(--border-radius-sm);\n  border: 1px dashed var(--border-color);\n}\n.qr-code[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  background: white;\n  padding: 10px;\n  border: 1px solid var(--border-color);\n  border-radius: var(--border-radius-sm);\n}\n.qr-code[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 180px;\n  height: 180px;\n  object-fit: contain;\n}\n.bank-details[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.detail-row[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  width: 120px;\n  color: var(--text-secondary);\n  font-size: 14px;\n}\n.detail-row[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--text-primary);\n}\n.detail-row[_ngcontent-%COMP%]   .value.highlight[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 16px;\n}\n.detail-row[_ngcontent-%COMP%]   .value.price[_ngcontent-%COMP%] {\n  color: var(--danger);\n  font-size: 18px;\n}\n.detail-row[_ngcontent-%COMP%]   .value.note[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 12px;\n  border-radius: var(--border-radius-sm);\n  background: rgba(245, 158, 11, 0.1);\n  color: var(--warning);\n}\n.alert[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.cod-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 16px;\n  padding: 30px;\n  background: var(--bg-secondary);\n  border-radius: var(--border-radius-sm);\n  margin-bottom: 40px;\n  color: var(--text-secondary);\n}\n.cod-info[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 48px;\n  color: var(--primary);\n}\n.success-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 16px;\n}\n@media (max-width: 768px) {\n  .checkout-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .transfer-box[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n  }\n  .detail-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: center;\n    gap: 4px;\n  }\n  .detail-row[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n    width: auto;\n  }\n  .success-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=checkout.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckoutComponent, { className: "CheckoutComponent", filePath: "src\\app\\features\\checkout\\checkout.component.ts", lineNumber: 895 });
})();
export {
  CheckoutComponent
};
//# sourceMappingURL=chunk-KLWMJHGN.js.map
