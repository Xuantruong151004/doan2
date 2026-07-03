import {
  OrderService
} from "./chunk-UMLOQX7G.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-PRADD63G.js";
import {
  AuthService
} from "./chunk-CYCM4AK6.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-P4B6ZKFU.js";
import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  DestroyRef,
  HttpClient,
  Observable,
  assertInInjectionContext,
  inject,
  signal,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UKAQQTWP.js";
import {
  __spreadValues
} from "./chunk-GLLL6ZVE.js";

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
function takeUntilDestroyed(destroyRef) {
  if (!destroyRef) {
    assertInInjectionContext(takeUntilDestroyed);
    destroyRef = inject(DestroyRef);
  }
  const destroyed$ = new Observable((observer) => {
    const unregisterFn = destroyRef.onDestroy(observer.next.bind(observer));
    return unregisterFn;
  });
  return (source) => {
    return source.pipe(takeUntil(destroyed$));
  };
}

// src/app/features/account/account.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AccountComponent_Conditional_53_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function AccountComponent_Conditional_53_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startEdit());
    });
    \u0275\u0275elementStart(1, "span", 9);
    \u0275\u0275text(2, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Ch\u1EC9nh s\u1EEDa ");
    \u0275\u0275elementEnd();
  }
}
function AccountComponent_Conditional_53_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 20)(2, "span", 21);
    \u0275\u0275text(3, "H\u1ECD t\xEAn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 22);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 20)(7, "span", 21);
    \u0275\u0275text(8, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 22);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 20)(12, "span", 21);
    \u0275\u0275text(13, "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 22);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 20)(17, "span", 21);
    \u0275\u0275text(18, "\u0110\u1ECBa ch\u1EC9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 22);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 20)(22, "span", 21);
    \u0275\u0275text(23, "T\u1EC9nh/Th\xE0nh ph\u1ED1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 22);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 20)(27, "span", 21);
    \u0275\u0275text(28, "C\u1EA5p \u0111\u1ED9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 22)(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 20)(33, "span", 21);
    \u0275\u0275text(34, "\u0110i\u1EC3m t\xEDch l\u0169y");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 22);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r1.authService.user()) == null ? null : tmp_2_0.fullName);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_3_0 = ctx_r1.authService.user()) == null ? null : tmp_3_0.email);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(((tmp_4_0 = ctx_r1.authService.user()) == null ? null : tmp_4_0.phone) || "Ch\u01B0a c\u1EADp nh\u1EADt");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(((tmp_5_0 = ctx_r1.authService.user()) == null ? null : tmp_5_0.address) || "Ch\u01B0a c\u1EADp nh\u1EADt");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(((tmp_6_0 = ctx_r1.authService.user()) == null ? null : tmp_6_0.city) || "Ch\u01B0a c\u1EADp nh\u1EADt");
    \u0275\u0275advance(5);
    \u0275\u0275classMapInterpolate1("member-badge badge-", (tmp_7_0 = ctx_r1.authService.user()) == null ? null : tmp_7_0.customerType, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCustomerTypeLabel(), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", (tmp_9_0 = ctx_r1.authService.user()) == null ? null : tmp_9_0.loyaltyPoints, " \u0111i\u1EC3m");
  }
}
function AccountComponent_Conditional_53_Conditional_6_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saveError);
  }
}
function AccountComponent_Conditional_53_Conditional_6_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275text(1, "\u2713 C\u1EADp nh\u1EADt th\xF4ng tin th\xE0nh c\xF4ng!");
    \u0275\u0275elementEnd();
  }
}
function AccountComponent_Conditional_53_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24)(2, "div", 25)(3, "label", 26);
    \u0275\u0275text(4, "H\u1ECD v\xE0 t\xEAn *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_53_Conditional_6_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editData.fullName, $event) || (ctx_r1.editData.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 25)(7, "label", 26);
    \u0275\u0275text(8, "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_53_Conditional_6_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editData.phone, $event) || (ctx_r1.editData.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 25)(11, "label", 26);
    \u0275\u0275text(12, "\u0110\u1ECBa ch\u1EC9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "textarea", 29);
    \u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_53_Conditional_6_Template_textarea_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editData.address, $event) || (ctx_r1.editData.address = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 24)(15, "div", 25)(16, "label", 26);
    \u0275\u0275text(17, "T\u1EC9nh/Th\xE0nh ph\u1ED1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_53_Conditional_6_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editData.city, $event) || (ctx_r1.editData.city = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 25)(20, "label", 26);
    \u0275\u0275text(21, "Qu\u1EADn/Huy\u1EC7n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_53_Conditional_6_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editData.district, $event) || (ctx_r1.editData.district = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 25)(24, "label", 26);
    \u0275\u0275text(25, "Ph\u01B0\u1EDDng/X\xE3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_53_Conditional_6_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editData.ward, $event) || (ctx_r1.editData.ward = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275element(27, "div", 30);
    \u0275\u0275elementStart(28, "h3", 31);
    \u0275\u0275text(29, "\u0110\u1ED5i m\u1EADt kh\u1EA9u ");
    \u0275\u0275elementStart(30, "small");
    \u0275\u0275text(31, "(b\u1ECF tr\u1ED1ng n\u1EBFu kh\xF4ng \u0111\u1ED5i)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 24)(33, "div", 25)(34, "label", 26);
    \u0275\u0275text(35, "M\u1EADt kh\u1EA9u m\u1EDBi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_53_Conditional_6_Template_input_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editData.newPassword, $event) || (ctx_r1.editData.newPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 25)(38, "label", 26);
    \u0275\u0275text(39, "X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_53_Conditional_6_Template_input_ngModelChange_40_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editData.confirmPassword, $event) || (ctx_r1.editData.confirmPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(41, AccountComponent_Conditional_53_Conditional_6_Conditional_41_Template, 2, 1, "div", 33)(42, AccountComponent_Conditional_53_Conditional_6_Conditional_42_Template, 2, 0, "div", 34);
    \u0275\u0275elementStart(43, "div", 35)(44, "button", 36);
    \u0275\u0275listener("click", function AccountComponent_Conditional_53_Conditional_6_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelEdit());
    });
    \u0275\u0275text(45, "H\u1EE7y");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "button", 37);
    \u0275\u0275listener("click", function AccountComponent_Conditional_53_Conditional_6_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveProfile());
    });
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editData.fullName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editData.phone);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editData.address);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editData.city);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editData.district);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editData.ward);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editData.newPassword);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editData.confirmPassword);
    \u0275\u0275advance();
    \u0275\u0275conditional(41, ctx_r1.saveError ? 41 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(42, ctx_r1.saveSuccess ? 42 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "\u0110ang l\u01B0u..." : "L\u01B0u thay \u0111\u1ED5i", " ");
  }
}
function AccountComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "h2");
    \u0275\u0275text(3, "Th\xF4ng tin c\xE1 nh\xE2n");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AccountComponent_Conditional_53_Conditional_4_Template, 4, 0, "button", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, AccountComponent_Conditional_53_Conditional_5_Template, 37, 10, "div", 18)(6, AccountComponent_Conditional_53_Conditional_6_Template, 48, 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275conditional(4, !ctx_r1.editMode ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(5, !ctx_r1.editMode ? 5 : 6);
  }
}
function AccountComponent_Conditional_54_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275element(1, "div", 39);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0110ang t\u1EA3i \u0111\u01A1n h\xE0ng...");
    \u0275\u0275elementEnd()();
  }
}
function AccountComponent_Conditional_54_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "span", 9);
    \u0275\u0275text(2, "shopping_bag");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "B\u1EA1n ch\u01B0a c\xF3 \u0111\u01A1n h\xE0ng n\xE0o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 41);
    \u0275\u0275text(6, "Mua s\u1EAFm ngay");
    \u0275\u0275elementEnd()();
  }
}
function AccountComponent_Conditional_54_Conditional_5_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function AccountComponent_Conditional_54_Conditional_5_For_2_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const order_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancelOrder(order_r5.id));
    });
    \u0275\u0275text(1, "H\u1EE7y \u0111\u01A1n");
    \u0275\u0275elementEnd();
  }
}
function AccountComponent_Conditional_54_Conditional_5_For_2_For_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 56);
  }
  if (rf & 2) {
    const item_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", item_r6.productImage, \u0275\u0275sanitizeUrl)("alt", item_r6.productName);
  }
}
function AccountComponent_Conditional_54_Conditional_5_For_2_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275template(1, AccountComponent_Conditional_54_Conditional_5_For_2_For_13_Conditional_1_Template, 1, 2, "img", 56);
    \u0275\u0275elementStart(2, "span", 57);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 58);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 59);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional(1, item_r6.productImage ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r6.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("x", item_r6.quantity, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(item_r6.subtotal));
  }
}
function AccountComponent_Conditional_54_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 44)(2, "div", 45)(3, "span", 46);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 47);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 48)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, AccountComponent_Conditional_54_Conditional_5_For_2_Conditional_10_Template, 2, 0, "button", 49);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 50);
    \u0275\u0275repeaterCreate(12, AccountComponent_Conditional_54_Conditional_5_For_2_For_13_Template, 8, 4, "div", 51, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 52)(15, "span", 53)(16, "span", 9);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 54);
    \u0275\u0275text(20, "T\u1ED5ng: ");
    \u0275\u0275elementStart(21, "strong");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const order_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(order_r5.orderCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(order_r5.createdAt));
    \u0275\u0275advance(2);
    \u0275\u0275classMapInterpolate1("order-status status-", order_r5.status, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getStatusLabel(order_r5.status));
    \u0275\u0275advance();
    \u0275\u0275conditional(10, order_r5.status === "pending" ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(order_r5.orderItems);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getPaymentIcon(order_r5.paymentMethod));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getPaymentLabel(order_r5.paymentMethod), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(order_r5.totalAmount));
  }
}
function AccountComponent_Conditional_54_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275repeaterCreate(1, AccountComponent_Conditional_54_Conditional_5_For_2_Template, 23, 10, "div", 43, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.orders());
  }
}
function AccountComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "h2");
    \u0275\u0275text(2, "\u0110\u01A1n h\xE0ng c\u1EE7a t\xF4i");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AccountComponent_Conditional_54_Conditional_3_Template, 4, 0, "div", 38)(4, AccountComponent_Conditional_54_Conditional_4_Template, 7, 0)(5, AccountComponent_Conditional_54_Conditional_5_Template, 3, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(3, ctx_r1.loadingOrders() ? 3 : ctx_r1.orders().length === 0 ? 4 : 5);
  }
}
function AccountComponent_Conditional_55_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275element(1, "div", 39);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd()();
  }
}
function AccountComponent_Conditional_55_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "span", 9);
    \u0275\u0275text(2, "receipt_long");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Ch\u01B0a c\xF3 giao d\u1ECBch n\xE0o");
    \u0275\u0275elementEnd()();
  }
}
function AccountComponent_Conditional_55_Conditional_5_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 67);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const payment_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("M\xE3 GD: ", payment_r7.transactionId, "");
  }
}
function AccountComponent_Conditional_55_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 62)(2, "div", 63)(3, "span", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 64)(6, "span", 65);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 66);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, AccountComponent_Conditional_55_Conditional_5_For_2_Conditional_10_Template, 2, 1, "span", 67);
    \u0275\u0275elementStart(11, "span", 68);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 69)(14, "span", 70);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const payment_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("provider-" + payment_r7.provider);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getProviderIcon(payment_r7.provider));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getProviderLabel(payment_r7.provider));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u0110\u01A1n h\xE0ng: ", payment_r7.orderCode || "#" + payment_r7.orderId, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(10, payment_r7.transactionId ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(payment_r7.createdAt));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(payment_r7.amount));
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("payment-status status-", payment_r7.status, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getPaymentStatusLabel(payment_r7.status), " ");
  }
}
function AccountComponent_Conditional_55_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275repeaterCreate(1, AccountComponent_Conditional_55_Conditional_5_For_2_Template, 18, 12, "div", 61, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.payments());
  }
}
function AccountComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "h2");
    \u0275\u0275text(2, "L\u1ECBch s\u1EED giao d\u1ECBch thanh to\xE1n");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AccountComponent_Conditional_55_Conditional_3_Template, 4, 0, "div", 38)(4, AccountComponent_Conditional_55_Conditional_4_Template, 5, 0)(5, AccountComponent_Conditional_55_Conditional_5_Template, 3, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(3, ctx_r1.loadingPayments() ? 3 : ctx_r1.payments().length === 0 ? 4 : 5);
  }
}
var AccountComponent = class _AccountComponent {
  constructor(authService, orderService, http, route) {
    this.authService = authService;
    this.orderService = orderService;
    this.http = http;
    this.route = route;
    this.activeTab = "profile";
    this.orders = signal([]);
    this.payments = signal([]);
    this.loadingOrders = signal(false);
    this.loadingPayments = signal(false);
    this.editMode = false;
    this.saving = false;
    this.saveError = "";
    this.saveSuccess = false;
    this.editData = {};
    this.destroyRef = inject(DestroyRef);
  }
  ngOnInit() {
    this.route.queryParams.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      if (params["tab"]) {
        this.activeTab = params["tab"];
        if (params["tab"] === "orders")
          this.reloadOrders();
        if (params["tab"] === "payments")
          this.loadPayments();
      }
    });
  }
  // ===== PROFILE METHODS =====
  startEdit() {
    const user = this.authService.user();
    this.editData = {
      fullName: user?.fullName || "",
      phone: user?.phone || "",
      address: user?.address || "",
      city: user?.city || "",
      district: user?.district || "",
      ward: user?.ward || "",
      newPassword: "",
      confirmPassword: ""
    };
    this.editMode = true;
    this.saveError = "";
    this.saveSuccess = false;
  }
  cancelEdit() {
    this.editMode = false;
    this.saveError = "";
    this.saveSuccess = false;
  }
  saveProfile() {
    if (!this.editData.fullName?.trim()) {
      this.saveError = "H\u1ECD t\xEAn kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng";
      return;
    }
    if (this.editData.newPassword && this.editData.newPassword !== this.editData.confirmPassword) {
      this.saveError = "M\u1EADt kh\u1EA9u x\xE1c nh\u1EADn kh\xF4ng kh\u1EDBp";
      return;
    }
    this.saving = true;
    this.saveError = "";
    const body = {
      fullName: this.editData.fullName,
      phone: this.editData.phone,
      address: this.editData.address,
      city: this.editData.city,
      district: this.editData.district,
      ward: this.editData.ward
    };
    if (this.editData.newPassword) {
      body.password = this.editData.newPassword;
    }
    this.http.patch(`${environment.apiUrl}/users/profile`, body).subscribe({
      next: (updatedUser) => {
        this.saving = false;
        this.saveSuccess = true;
        this.editMode = false;
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          const merged = __spreadValues(__spreadValues({}, JSON.parse(storedUser)), updatedUser);
          localStorage.setItem("user", JSON.stringify(merged));
        }
        setTimeout(() => this.saveSuccess = false, 3e3);
      },
      error: (err) => {
        this.saving = false;
        this.saveError = err?.error?.message || "\u0110\xE3 c\xF3 l\u1ED7i x\u1EA3y ra. Vui l\xF2ng th\u1EED l\u1EA1i.";
      }
    });
  }
  // ===== ORDERS METHODS =====
  reloadOrders() {
    this.loadingOrders.set(true);
    this.orderService.getMyOrders().subscribe({
      next: (orders) => {
        this.orders.set(orders);
        this.loadingOrders.set(false);
      },
      error: () => this.loadingOrders.set(false)
    });
  }
  cancelOrder(orderId) {
    if (!confirm("B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n h\u1EE7y \u0111\u01A1n h\xE0ng n\xE0y?"))
      return;
    this.orderService.cancelOrder(orderId).subscribe({
      next: () => this.reloadOrders(),
      error: () => alert("Kh\xF4ng th\u1EC3 h\u1EE7y \u0111\u01A1n h\xE0ng n\xE0y")
    });
  }
  // ===== PAYMENTS METHODS =====
  loadPayments() {
    if (this.payments().length > 0)
      return;
    this.loadingPayments.set(true);
    this.http.get(`${environment.apiUrl}/payments/my-transactions`).subscribe({
      next: (data) => {
        this.payments.set(data);
        this.loadingPayments.set(false);
      },
      error: () => {
        this.loadingPayments.set(false);
        this.buildPaymentsFromOrders();
      }
    });
  }
  /** Tạo lịch sử thanh toán từ đơn hàng nếu API payment chưa sẵn */
  buildPaymentsFromOrders() {
    this.orderService.getMyOrders().subscribe({
      next: (orders) => {
        const fakeTxns = orders.filter((o) => o.paymentStatus !== "pending" || o.paymentMethod !== "cod").map((o) => ({
          id: o.id,
          orderId: o.id,
          orderCode: o.orderCode,
          provider: o.paymentMethod === "bank_transfer" ? "bank_transfer" : o.paymentMethod === "cod" ? "cod" : "bank_transfer",
          amount: o.totalAmount,
          status: o.paymentStatus === "paid" ? "success" : o.paymentStatus === "refunded" ? "refunded" : o.paymentStatus === "failed" ? "failed" : "pending",
          createdAt: o.createdAt
        }));
        this.payments.set(fakeTxns);
      },
      error: () => {
      }
    });
  }
  // ===== HELPERS =====
  getInitials() {
    const name = this.authService.user()?.fullName || "";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
  }
  getCustomerTypeLabel() {
    const types = {
      regular: "\u{1F396}\uFE0F Th\xE0nh vi\xEAn",
      silver: "\u{1F948} B\u1EA1c",
      gold: "\u{1F947} V\xE0ng",
      platinum: "\u{1F48E} Platinum"
    };
    return types[this.authService.user()?.customerType || "regular"];
  }
  getStatusLabel(status) {
    const s = {
      pending: "Ch\u1EDD x\xE1c nh\u1EADn",
      confirmed: "\u0110\xE3 x\xE1c nh\u1EADn",
      processing: "\u0110ang x\u1EED l\xFD",
      shipping: "\u0110ang giao",
      delivered: "\u0110\xE3 giao",
      cancelled: "\u0110\xE3 h\u1EE7y",
      refunded: "\u0110\xE3 ho\xE0n ti\u1EC1n"
    };
    return s[status] || status;
  }
  getPaymentLabel(method) {
    const m = {
      cod: "Thanh to\xE1n khi nh\u1EADn h\xE0ng",
      bank_transfer: "Chuy\u1EC3n kho\u1EA3n ng\xE2n h\xE0ng",
      credit_card: "Th\u1EBB t\xEDn d\u1EE5ng",
      e_wallet: "V\xED \u0111i\u1EC7n t\u1EED"
    };
    return m[method] || method;
  }
  getPaymentIcon(method) {
    const m = {
      cod: "local_shipping",
      bank_transfer: "account_balance",
      credit_card: "credit_card",
      e_wallet: "account_balance_wallet"
    };
    return m[method] || "payments";
  }
  getProviderLabel(provider) {
    const p = {
      vnpay: "VNPay",
      momo: "MoMo",
      bank_transfer: "Chuy\u1EC3n kho\u1EA3n",
      cod: "Ti\u1EC1n m\u1EB7t"
    };
    return p[provider] || provider;
  }
  getProviderIcon(provider) {
    const p = {
      vnpay: "credit_card",
      momo: "account_balance_wallet",
      bank_transfer: "account_balance",
      cod: "local_shipping"
    };
    return p[provider] || "payments";
  }
  getPaymentStatusLabel(status) {
    const s = {
      success: "Th\xE0nh c\xF4ng",
      pending: "\u0110ang ch\u1EDD",
      failed: "Th\u1EA5t b\u1EA1i",
      refunded: "Ho\xE0n ti\u1EC1n"
    };
    return s[status] || status;
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  formatCompact(amount) {
    if (amount >= 1e6)
      return (amount / 1e6).toFixed(1) + "tr";
    if (amount >= 1e3)
      return (amount / 1e3).toFixed(0) + "k";
    return amount.toLocaleString("vi-VN") + "\u0111";
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  }
  static {
    this.\u0275fac = function AccountComponent_Factory(t) {
      return new (t || _AccountComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(OrderService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ActivatedRoute));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccountComponent, selectors: [["app-account"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 56, vars: 20, consts: [[1, "account-page"], [1, "container"], [1, "account-layout"], [1, "account-sidebar"], [1, "user-card"], [1, "avatar"], [1, "user-details"], [1, "loyalty-box"], [1, "loyalty-item"], [1, "material-icons"], [1, "account-nav"], [3, "click"], ["routerLink", "/wishlist"], [1, "logout-btn", 3, "click"], [1, "account-content"], [1, "content-card"], [1, "card-header"], [1, "btn", "btn-primary", "btn-sm"], [1, "profile-info"], [1, "btn", "btn-primary", "btn-sm", 3, "click"], [1, "info-row"], [1, "label"], [1, "value"], [1, "edit-form"], [1, "form-row"], [1, "form-group"], [1, "form-label"], ["type", "text", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "tel", 1, "form-control", 3, "ngModelChange", "ngModel"], ["rows", "2", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "divider"], [1, "section-label"], ["type", "password", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "alert-error"], [1, "alert-success"], [1, "edit-actions"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", "btn-primary", 3, "click", "disabled"], [1, "loading-state"], [1, "spinner"], [1, "empty-state"], ["routerLink", "/products", 1, "btn", "btn-primary"], [1, "orders-list"], [1, "order-card"], [1, "order-header"], [1, "order-meta"], [1, "order-code"], [1, "order-date"], [1, "order-right"], [1, "btn-cancel"], [1, "order-items"], [1, "order-item"], [1, "order-footer"], [1, "payment-method"], [1, "order-total"], [1, "btn-cancel", 3, "click"], [1, "item-img", 3, "src", "alt"], [1, "item-name"], [1, "item-qty"], [1, "item-price"], [1, "payments-list"], [1, "payment-card"], [1, "payment-left"], [1, "payment-icon"], [1, "payment-info"], [1, "payment-provider"], [1, "payment-order"], [1, "payment-txn"], [1, "payment-date"], [1, "payment-right"], [1, "payment-amount"]], template: function AccountComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "aside", 3)(4, "div", 4)(5, "div", 5);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 6)(8, "h3");
        \u0275\u0275text(9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "span");
        \u0275\u0275text(11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "span");
        \u0275\u0275text(13);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(14, "div", 7)(15, "div", 8)(16, "span", 9);
        \u0275\u0275text(17, "stars");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div")(19, "strong");
        \u0275\u0275text(20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "small");
        \u0275\u0275text(22, "\u0110i\u1EC3m t\xEDch l\u0169y");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 8)(24, "span", 9);
        \u0275\u0275text(25, "payments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div")(27, "strong");
        \u0275\u0275text(28);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "small");
        \u0275\u0275text(30, "T\u1ED5ng chi ti\xEAu");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(31, "nav", 10)(32, "button", 11);
        \u0275\u0275listener("click", function AccountComponent_Template_button_click_32_listener() {
          ctx.activeTab = "profile";
          return ctx.editMode = false;
        });
        \u0275\u0275elementStart(33, "span", 9);
        \u0275\u0275text(34, "person");
        \u0275\u0275elementEnd();
        \u0275\u0275text(35, " Th\xF4ng tin c\xE1 nh\xE2n ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "button", 11);
        \u0275\u0275listener("click", function AccountComponent_Template_button_click_36_listener() {
          ctx.activeTab = "orders";
          return ctx.reloadOrders();
        });
        \u0275\u0275elementStart(37, "span", 9);
        \u0275\u0275text(38, "shopping_bag");
        \u0275\u0275elementEnd();
        \u0275\u0275text(39, " \u0110\u01A1n h\xE0ng c\u1EE7a t\xF4i ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "button", 11);
        \u0275\u0275listener("click", function AccountComponent_Template_button_click_40_listener() {
          ctx.activeTab = "payments";
          return ctx.loadPayments();
        });
        \u0275\u0275elementStart(41, "span", 9);
        \u0275\u0275text(42, "receipt_long");
        \u0275\u0275elementEnd();
        \u0275\u0275text(43, " L\u1ECBch s\u1EED thanh to\xE1n ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "button", 12)(45, "span", 9);
        \u0275\u0275text(46, "favorite");
        \u0275\u0275elementEnd();
        \u0275\u0275text(47, " S\u1EA3n ph\u1EA9m y\xEAu th\xEDch ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(48, "button", 13);
        \u0275\u0275listener("click", function AccountComponent_Template_button_click_48_listener() {
          return ctx.authService.logout();
        });
        \u0275\u0275elementStart(49, "span", 9);
        \u0275\u0275text(50, "logout");
        \u0275\u0275elementEnd();
        \u0275\u0275text(51, " \u0110\u0103ng xu\u1EA5t ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(52, "div", 14);
        \u0275\u0275template(53, AccountComponent_Conditional_53_Template, 7, 2, "div", 15)(54, AccountComponent_Conditional_54_Template, 6, 1, "div", 15)(55, AccountComponent_Conditional_55_Template, 6, 1, "div", 15);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        let tmp_1_0;
        let tmp_2_0;
        let tmp_3_0;
        let tmp_5_0;
        let tmp_6_0;
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.getInitials());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate((tmp_1_0 = ctx.authService.user()) == null ? null : tmp_1_0.fullName);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate((tmp_2_0 = ctx.authService.user()) == null ? null : tmp_2_0.email);
        \u0275\u0275advance();
        \u0275\u0275classMapInterpolate1("member-badge badge-", (tmp_3_0 = ctx.authService.user()) == null ? null : tmp_3_0.customerType, "");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.getCustomerTypeLabel(), " ");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(((tmp_5_0 = ctx.authService.user()) == null ? null : tmp_5_0.loyaltyPoints) || 0);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.formatCompact(((tmp_6_0 = ctx.authService.user()) == null ? null : tmp_6_0.totalSpent) || 0));
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.activeTab === "profile");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.activeTab === "orders");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.activeTab === "payments");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.activeTab === "wishlist");
        \u0275\u0275advance(9);
        \u0275\u0275conditional(53, ctx.activeTab === "profile" ? 53 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(54, ctx.activeTab === "orders" ? 54 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(55, ctx.activeTab === "payments" ? 55 : -1);
      }
    }, dependencies: [RouterLink, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.account-page[_ngcontent-%COMP%] {\n  padding: 40px 0 60px;\n}\n.account-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 290px 1fr;\n  gap: 28px;\n}\n.account-sidebar[_ngcontent-%COMP%] {\n  height: fit-content;\n  position: sticky;\n  top: 90px;\n}\n.user-card[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #1e3a8a 0%,\n      #3b82f6 100%);\n  color: white;\n  border-radius: 16px;\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 12px;\n}\n.avatar[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  border: 2px solid rgba(255, 255, 255, 0.4);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.user-details[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  margin: 0 0 2px;\n}\n.user-details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  opacity: 0.8;\n  display: block;\n}\n.member-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-top: 6px;\n  padding: 2px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.badge-regular[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  color: white;\n}\n.badge-silver[_ngcontent-%COMP%] {\n  background: #e2e8f0;\n  color: #475569;\n}\n.badge-gold[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.3);\n  color: #92400e;\n}\n.badge-platinum[_ngcontent-%COMP%] {\n  background: rgba(139, 92, 246, 0.3);\n  color: #5b21b6;\n}\n.loyalty-box[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 16px;\n  display: flex;\n  gap: 12px;\n  margin-bottom: 12px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);\n}\n.loyalty-item[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.loyalty-item[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-size: 22px;\n}\n.loyalty-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 16px;\n  font-weight: 700;\n}\n.loyalty-item[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-secondary);\n}\n.account-nav[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);\n}\n.account-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 14px;\n  border: none;\n  background: none;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-secondary);\n  cursor: pointer;\n  text-align: left;\n  width: 100%;\n  transition: all 0.2s;\n}\n.account-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: var(--bg-secondary);\n  color: var(--primary);\n}\n.account-nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: var(--primary);\n}\n.account-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.logout-btn[_ngcontent-%COMP%] {\n  color: var(--danger) !important;\n}\n.logout-btn[_ngcontent-%COMP%]:hover {\n  background: #fee2e2 !important;\n}\n.content-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 28px;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  margin: 0;\n}\n.content-card[_ngcontent-%COMP%]    > h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  margin-bottom: 24px;\n}\n.profile-info[_ngcontent-%COMP%] {\n}\n.info-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 14px 0;\n  border-bottom: 1px solid var(--border-color);\n}\n.info-row[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  width: 160px;\n  color: var(--text-secondary);\n  font-size: 14px;\n}\n.info-row[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  flex: 1;\n  font-weight: 500;\n}\n.edit-form[_ngcontent-%COMP%] {\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.form-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-secondary);\n  margin-bottom: 6px;\n}\n.divider[_ngcontent-%COMP%] {\n  border: none;\n  border-top: 1px solid var(--border-color);\n  margin: 24px 0 16px;\n}\n.section-label[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  margin-bottom: 16px;\n  color: var(--text-primary);\n}\n.section-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-secondary);\n  font-weight: 400;\n}\n.alert-error[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: var(--danger);\n  padding: 12px 16px;\n  border-radius: 8px;\n  font-size: 14px;\n  margin-bottom: 16px;\n}\n.alert-success[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n  padding: 12px 16px;\n  border-radius: 8px;\n  font-size: 14px;\n  margin-bottom: 16px;\n}\n.edit-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 24px;\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-secondary);\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border-color);\n  border-top-color: var(--primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n}\n.empty-state[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 64px;\n  color: var(--text-light);\n  display: block;\n  margin-bottom: 16px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-bottom: 20px;\n}\n.orders-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.order-card[_ngcontent-%COMP%] {\n  border: 1px solid var(--border-color);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.order-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 16px;\n  background: #f8fafc;\n  border-bottom: 1px solid var(--border-color);\n}\n.order-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.order-code[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.order-date[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-secondary);\n}\n.order-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.order-status[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: #b45309;\n}\n.status-confirmed[_ngcontent-%COMP%], .status-processing[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.1);\n  color: var(--primary);\n}\n.status-shipping[_ngcontent-%COMP%] {\n  background: rgba(99, 102, 241, 0.1);\n  color: #6366f1;\n}\n.status-delivered[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: var(--success);\n}\n.status-cancelled[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  font-size: 12px;\n  border: 1px solid var(--danger);\n  color: var(--danger);\n  background: none;\n  padding: 4px 10px;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-cancel[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  color: white;\n}\n.order-items[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.order-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.item-img[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 6px;\n  object-fit: cover;\n  border: 1px solid var(--border-color);\n  flex-shrink: 0;\n}\n.item-name[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 14px;\n}\n.item-qty[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 13px;\n}\n.item-price[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n}\n.order-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 16px;\n  border-top: 1px solid var(--border-color);\n  background: #fafafa;\n}\n.payment-method[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  color: var(--text-secondary);\n}\n.payment-method[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.order-total[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.order-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.payments-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.payment-card[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px;\n  border: 1px solid var(--border-color);\n  border-radius: 12px;\n  transition: background 0.2s;\n}\n.payment-card[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.payment-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.payment-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.provider-vnpay[_ngcontent-%COMP%] {\n  background: #fff3f3;\n  color: #e11d48;\n}\n.provider-momo[_ngcontent-%COMP%] {\n  background: #fdf0ff;\n  color: #a21caf;\n}\n.provider-bank_transfer[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: var(--primary);\n}\n.provider-cod[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #ea580c;\n}\n.payment-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.payment-provider[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n}\n.payment-order[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-secondary);\n}\n.payment-txn[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-light);\n  font-family: monospace;\n}\n.payment-date[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-light);\n}\n.payment-right[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 6px;\n}\n.payment-amount[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--text-primary);\n}\n.payment-status[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.status-success[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #ea580c;\n}\n.status-failed[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: var(--danger);\n}\n.status-refunded[_ngcontent-%COMP%] {\n  background: #f0f9ff;\n  color: var(--primary);\n}\n@media (max-width: 768px) {\n  .account-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .account-sidebar[_ngcontent-%COMP%] {\n    position: static;\n  }\n  .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=account.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccountComponent, { className: "AccountComponent", filePath: "src\\app\\features\\account\\account.component.ts", lineNumber: 605 });
})();
export {
  AccountComponent
};
/*! Bundled license information:

@angular/core/fesm2022/rxjs-interop.mjs:
  (**
   * @license Angular v17.3.12
   * (c) 2010-2024 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=chunk-GMUYHMMN.js.map
