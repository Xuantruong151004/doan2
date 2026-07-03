import {
  CompareService
} from "./chunk-D2YTT3JE.js";
import {
  ProductService
} from "./chunk-ZL7SLYSM.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-PRADD63G.js";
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
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-P4B6ZKFU.js";
import "./chunk-BMKVMGER.js";
import {
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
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
  ɵɵrepeaterTrackByIdentity,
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
import "./chunk-GLLL6ZVE.js";

// src/app/features/products/product-detail/product-detail.component.ts
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.id;
function ProductDetailComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275text(1, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd();
  }
}
function ProductDetailComponent_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Gi\u1EA3m ", ctx_r1.getDiscountPercent(), "%");
  }
}
function ProductDetailComponent_Conditional_1_Conditional_18_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Conditional_18_For_4_Template_button_click_0_listener() {
      const img_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectImage(img_r5));
    });
    \u0275\u0275element(1, "img", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const img_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", ctx_r1.selectedImage() === img_r5);
    \u0275\u0275advance();
    \u0275\u0275property("src", img_r5, \u0275\u0275sanitizeUrl);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "button", 40);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Conditional_18_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectImage(null));
    });
    \u0275\u0275element(2, "img", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, ProductDetailComponent_Conditional_1_Conditional_18_For_4_Template, 2, 3, "button", 42, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", !ctx_r1.selectedImage());
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.product().imageUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.product().gallery);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 45);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.product().price));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", ctx_r1.getDiscountPercent(), "%");
  }
}
function ProductDetailComponent_Conditional_1_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span", 26);
    \u0275\u0275text(2, "sd_storage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.product().storage);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span", 26);
    \u0275\u0275text(2, "memory");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("RAM ", ctx_r1.product().ram, "");
  }
}
function ProductDetailComponent_Conditional_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span", 26);
    \u0275\u0275text(2, "palette");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.product().color);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20)(1, "span", 26);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" C\xF2n h\xE0ng (", ctx_r1.product().stockQuantity, ") ");
  }
}
function ProductDetailComponent_Conditional_1_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46)(1, "span", 26);
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " H\u1EBFt h\xE0ng ");
    \u0275\u0275elementEnd();
  }
}
function ProductDetailComponent_Conditional_1_Conditional_90_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const highlight_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(highlight_r6);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h4");
    \u0275\u0275text(6, "\u0110i\u1EC3m n\u1ED5i b\u1EADt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ul", 47);
    \u0275\u0275repeaterCreate(8, ProductDetailComponent_Conditional_1_Conditional_90_For_9_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "h4");
    \u0275\u0275text(11, "Trong h\u1ED9p c\xF3 g\xEC?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "ul", 48)(13, "li");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "li");
    \u0275\u0275text(16, "1x C\xE1p s\u1EA1c");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "li");
    \u0275\u0275text(18, "1x S\xE1ch h\u01B0\u1EDBng d\u1EABn s\u1EED d\u1EE5ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "li");
    \u0275\u0275text(20, "1x Kim ch\u1ECDc SIM");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.product().name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.product().description || ctx_r1.getAutoDescription());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.getHighlights());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("1x ", ctx_r1.product().name, "");
  }
}
function ProductDetailComponent_Conditional_1_Conditional_91_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "span", 50);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 51);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r7.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r7.value);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275repeaterCreate(1, ProductDetailComponent_Conditional_1_Conditional_91_For_2_Template, 5, 2, "div", 49, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.getFullSpecs());
  }
}
function ProductDetailComponent_Conditional_1_Conditional_92_Conditional_1_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 53)(2, "span", 54);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 55);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 56);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const review_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((review_r8.user == null ? null : review_r8.user.fullName) || "Kh\xE1ch h\xE0ng");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate("\u2B50".repeat(review_r8.rating));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(review_r8.comment);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_92_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ProductDetailComponent_Conditional_1_Conditional_92_Conditional_1_For_1_Template, 8, 3, "div", 52, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r1.product().reviews);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_92_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1, "Ch\u01B0a c\xF3 \u0111\xE1nh gi\xE1 n\xE0o cho s\u1EA3n ph\u1EA9m n\xE0y.");
    \u0275\u0275elementEnd();
  }
}
function ProductDetailComponent_Conditional_1_Conditional_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, ProductDetailComponent_Conditional_1_Conditional_92_Conditional_1_Template, 2, 0)(2, ProductDetailComponent_Conditional_1_Conditional_92_Conditional_2_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(1, ctx_r1.product().reviews && ctx_r1.product().reviews.length > 0 ? 1 : 2);
  }
}
function ProductDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 1)(1, "div", 2)(2, "nav", 3)(3, "a", 4);
    \u0275\u0275text(4, "Trang ch\u1EE7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 5);
    \u0275\u0275text(8, "S\u1EA3n ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 6)(14, "div", 7)(15, "div", 8);
    \u0275\u0275template(16, ProductDetailComponent_Conditional_1_Conditional_16_Template, 2, 1, "span", 9);
    \u0275\u0275elementStart(17, "img", 10);
    \u0275\u0275listener("error", function ProductDetailComponent_Conditional_1_Template_img_error_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImageError($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, ProductDetailComponent_Conditional_1_Conditional_18_Template, 5, 3, "div", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 12)(20, "span", 13);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "h1", 14);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 15)(25, "span", 16);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275template(27, ProductDetailComponent_Conditional_1_Conditional_27_Template, 4, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 17);
    \u0275\u0275template(29, ProductDetailComponent_Conditional_1_Conditional_29_Template, 5, 1, "div", 18)(30, ProductDetailComponent_Conditional_1_Conditional_30_Template, 5, 1, "div", 18)(31, ProductDetailComponent_Conditional_1_Conditional_31_Template, 5, 1, "div", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 19);
    \u0275\u0275template(33, ProductDetailComponent_Conditional_1_Conditional_33_Template, 4, 1, "span", 20)(34, ProductDetailComponent_Conditional_1_Conditional_34_Template, 4, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 21)(36, "div", 22)(37, "button", 23);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.decreaseQuantity());
    });
    \u0275\u0275text(38, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "input", 24);
    \u0275\u0275twoWayListener("ngModelChange", function ProductDetailComponent_Conditional_1_Template_input_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.quantity, $event) || (ctx_r1.quantity = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 23);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.increaseQuantity());
    });
    \u0275\u0275text(41, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "button", 25);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addToCart());
    });
    \u0275\u0275elementStart(43, "span", 26);
    \u0275\u0275text(44, "add_shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275text(45, " Th\xEAm v\xE0o gi\u1ECF h\xE0ng ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 27)(47, "button", 28);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.buyNow());
    });
    \u0275\u0275elementStart(48, "span", 26);
    \u0275\u0275text(49, "flash_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(50, " Mua ngay ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 29)(52, "button", 30);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_52_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleWishlist());
    });
    \u0275\u0275elementStart(53, "span", 26);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd();
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "button", 30);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_56_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleCompare());
    });
    \u0275\u0275elementStart(57, "span", 26);
    \u0275\u0275text(58, "compare_arrows");
    \u0275\u0275elementEnd();
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 31)(61, "div", 32)(62, "span", 26);
    \u0275\u0275text(63, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "span");
    \u0275\u0275text(65, "Ch\xEDnh h\xE3ng 100%");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 32)(67, "span", 26);
    \u0275\u0275text(68, "local_shipping");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "span");
    \u0275\u0275text(70, "Giao h\xE0ng to\xE0n qu\u1ED1c - Mi\u1EC5n ph\xED");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "div", 32)(72, "span", 26);
    \u0275\u0275text(73, "autorenew");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "span");
    \u0275\u0275text(75, "\u0110\u1ED5i tr\u1EA3 30 ng\xE0y");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(76, "div", 32)(77, "span", 26);
    \u0275\u0275text(78, "build");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "span");
    \u0275\u0275text(80, "B\u1EA3o h\xE0nh 12 th\xE1ng ch\xEDnh h\xE3ng");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(81, "div", 33)(82, "div", 34)(83, "button", 35);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_83_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "description");
    });
    \u0275\u0275text(84, "M\xF4 t\u1EA3 s\u1EA3n ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "button", 35);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_85_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "specs");
    });
    \u0275\u0275text(86, "Th\xF4ng s\u1ED1 k\u1EF9 thu\u1EADt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "button", 35);
    \u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_87_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "reviews");
    });
    \u0275\u0275text(88, "\u0110\xE1nh gi\xE1");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "div", 36);
    \u0275\u0275template(90, ProductDetailComponent_Conditional_1_Conditional_90_Template, 21, 3, "div", 37)(91, ProductDetailComponent_Conditional_1_Conditional_91_Template, 3, 0, "div", 38)(92, ProductDetailComponent_Conditional_1_Conditional_92_Template, 3, 1, "div", 39);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r1.product().name);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(16, ctx_r1.product().salePrice ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.selectedImage() || ctx_r1.product().imageUrl || ctx_r1.getPlaceholderUrl(), \u0275\u0275sanitizeUrl)("alt", ctx_r1.product().name);
    \u0275\u0275advance();
    \u0275\u0275conditional(18, ctx_r1.product().gallery && ctx_r1.product().gallery.length > 0 ? 18 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.product().brand);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.product().name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.product().salePrice || ctx_r1.product().price));
    \u0275\u0275advance();
    \u0275\u0275conditional(27, ctx_r1.product().salePrice ? 27 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(29, ctx_r1.product().storage ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(30, ctx_r1.product().ram ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(31, ctx_r1.product().color ? 31 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(33, ctx_r1.product().stockQuantity > 0 ? 33 : 34);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.quantity <= 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.quantity);
    \u0275\u0275property("max", ctx_r1.product().stockQuantity);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.quantity >= ctx_r1.product().stockQuantity);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.product().stockQuantity === 0);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.product().stockQuantity === 0);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("wishlisted", ctx_r1.wishlistService.isInWishlist(ctx_r1.product().id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.wishlistService.isInWishlist(ctx_r1.product().id) ? "favorite" : "favorite_border");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.wishlistService.isInWishlist(ctx_r1.product().id) ? "\u0110\xE3 th\xEAm v\xE0o y\xEAu th\xEDch" : "Th\xEAm v\xE0o y\xEAu th\xEDch", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("compared", ctx_r1.compareService.isInCompare(ctx_r1.product().id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.compareService.isInCompare(ctx_r1.product().id) ? "\u0110\xE3 th\xEAm so s\xE1nh" : "So s\xE1nh s\u1EA3n ph\u1EA9m", " ");
    \u0275\u0275advance(24);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "description");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "specs");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "reviews");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(90, ctx_r1.activeTab === "description" ? 90 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(91, ctx_r1.activeTab === "specs" ? 91 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(92, ctx_r1.activeTab === "reviews" ? 92 : -1);
  }
}
var ProductDetailComponent = class _ProductDetailComponent {
  constructor(route, router, productService, cartService, wishlistService, compareService, authService) {
    this.route = route;
    this.router = router;
    this.productService = productService;
    this.cartService = cartService;
    this.wishlistService = wishlistService;
    this.compareService = compareService;
    this.authService = authService;
    this.product = signal(null);
    this.loading = signal(true);
    this.selectedImage = signal(null);
    this.quantity = 1;
    this.activeTab = "description";
  }
  ngOnInit() {
    this.route.params.subscribe((params) => {
      const slug = params["slug"];
      this.loadProduct(slug);
    });
  }
  loadProduct(slug) {
    this.loading.set(true);
    this.productService.getProductBySlug(slug).subscribe({
      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
  selectImage(image) {
    this.selectedImage.set(image);
  }
  increaseQuantity() {
    if (this.quantity < (this.product()?.stockQuantity || 1)) {
      this.quantity++;
    }
  }
  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
  addToCart() {
    const p = this.product();
    if (p) {
      if (!this.cartService.addToCart(p, this.quantity)) {
        alert("Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 th\xEAm s\u1EA3n ph\u1EA9m v\xE0o gi\u1ECF h\xE0ng");
      }
    }
  }
  buyNow() {
    const p = this.product();
    if (p) {
      if (!this.cartService.setBuyNowItem(p, this.quantity)) {
        alert("Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 mua h\xE0ng");
        return;
      }
      this.router.navigate(["/checkout"]);
    }
  }
  toggleWishlist() {
    const p = this.product();
    if (!p)
      return;
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(["/login"]);
      return;
    }
    this.wishlistService.toggle(p.id).subscribe();
  }
  toggleCompare() {
    const p = this.product();
    if (!p)
      return;
    if (this.compareService.isInCompare(p.id)) {
      this.compareService.removeFromCompare(p.id);
    } else {
      const added = this.compareService.addToCompare(p);
      if (!added) {
        alert("Ch\u1EC9 c\xF3 th\u1EC3 so s\xE1nh t\u1ED1i \u0111a 4 s\u1EA3n ph\u1EA9m. Vui l\xF2ng x\xF3a b\u1EDBt s\u1EA3n ph\u1EA9m trong danh s\xE1ch so s\xE1nh.");
      } else {
        const go = confirm("\u0110\xE3 th\xEAm v\xE0o danh s\xE1ch so s\xE1nh! B\u1EA1n c\xF3 mu\u1ED1n xem so s\xE1nh ngay kh\xF4ng?");
        if (go)
          this.router.navigate(["/compare"]);
      }
    }
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(price);
  }
  getDiscountPercent() {
    const p = this.product();
    if (!p || !p.salePrice)
      return 0;
    return Math.round((1 - p.salePrice / p.price) * 100);
  }
  getPlaceholderUrl() {
    const p = this.product();
    const name = p?.name || "Product";
    return `https://via.placeholder.com/500x500/f0f0f0/666666?text=${encodeURIComponent(name)}`;
  }
  onImageError(event) {
    const img = event.target;
    const p = this.product();
    const name = p?.name || "Product";
    img.src = `https://via.placeholder.com/500x500/f0f0f0/666666?text=${encodeURIComponent(name)}`;
  }
  getAutoDescription() {
    const p = this.product();
    if (!p)
      return "";
    const brand = p.brand || "\u0110i\u1EC7n tho\u1EA1i";
    const storage = p.storage || "";
    const ram = p.ram || "";
    const color = p.color || "";
    return `${p.name} l\xE0 s\u1EA3n ph\u1EA9m ch\xEDnh h\xE3ng t\u1EEB ${brand}, mang \u0111\u1EBFn tr\u1EA3i nghi\u1EC7m s\u1EED d\u1EE5ng tuy\u1EC7t v\u1EDDi v\u1EDBi thi\u1EBFt k\u1EBF hi\u1EC7n \u0111\u1EA1i v\xE0 c\xF4ng ngh\u1EC7 ti\xEAn ti\u1EBFn. S\u1EA3n ph\u1EA9m \u0111\u01B0\u1EE3c trang b\u1ECB ${storage ? "b\u1ED9 nh\u1EDB trong " + storage : ""} ${ram ? "v\xE0 RAM " + ram : ""}, \u0111\xE1p \u1EE9ng t\u1ED1t m\u1ECDi nhu c\u1EA7u s\u1EED d\u1EE5ng h\xE0ng ng\xE0y t\u1EEB gi\u1EA3i tr\xED, c\xF4ng vi\u1EC7c \u0111\u1EBFn ch\u01A1i game. ${color ? "Phi\xEAn b\u1EA3n m\xE0u " + color + " sang tr\u1ECDng v\xE0 th\u1EDDi trang." : ""} B\u1EA3o h\xE0nh ch\xEDnh h\xE3ng 12 th\xE1ng t\u1EA1i h\u1EC7 th\u1ED1ng PhoneShop to\xE0n qu\u1ED1c.`;
  }
  getHighlights() {
    const p = this.product();
    if (!p)
      return [];
    const highlights = [];
    if (p.storage) {
      highlights.push(`B\u1ED9 nh\u1EDB trong l\u1EDBn ${p.storage} - L\u01B0u tr\u1EEF tho\u1EA3i m\xE1i`);
    }
    if (p.ram) {
      highlights.push(`RAM ${p.ram} - \u0110a nhi\u1EC7m m\u01B0\u1EE3t m\xE0`);
    }
    if (p.brand === "Apple") {
      highlights.push("Chip x\u1EED l\xFD m\u1EA1nh m\u1EBD t\u1EEB Apple");
      highlights.push("H\u1EC7 \u0111i\u1EC1u h\xE0nh iOS m\u01B0\u1EE3t m\xE0, b\u1EA3o m\u1EADt cao");
    } else if (p.brand === "Samsung") {
      highlights.push("M\xE0n h\xECnh Dynamic AMOLED s\u1EAFc n\xE9t");
      highlights.push("Camera ch\u1EA5t l\u01B0\u1EE3ng cao");
    } else {
      highlights.push("Hi\u1EC7u n\u0103ng m\u1EA1nh m\u1EBD, \u0111\xE1p \u1EE9ng m\u1ECDi t\xE1c v\u1EE5");
      highlights.push("Camera \u0111a d\u1EE5ng, ch\u1EE5p \u1EA3nh s\u1EAFc n\xE9t");
    }
    highlights.push("B\u1EA3o h\xE0nh ch\xEDnh h\xE3ng 12 th\xE1ng");
    highlights.push("H\u1ED7 tr\u1EE3 tr\u1EA3 g\xF3p 0% l\xE3i su\u1EA5t");
    return highlights;
  }
  getFullSpecs() {
    const p = this.product();
    if (!p)
      return [];
    const specs = [];
    specs.push({ key: "Th\u01B0\u01A1ng hi\u1EC7u", value: p.brand || "\u0110ang c\u1EADp nh\u1EADt" });
    specs.push({ key: "Model", value: p.model || p.name });
    if (p.storage) {
      specs.push({ key: "B\u1ED9 nh\u1EDB trong", value: p.storage });
    }
    if (p.ram) {
      specs.push({ key: "RAM", value: p.ram });
    }
    if (p.color) {
      specs.push({ key: "M\xE0u s\u1EAFc", value: p.color });
    }
    if (p.brand === "Apple") {
      specs.push({ key: "H\u1EC7 \u0111i\u1EC1u h\xE0nh", value: "iOS" });
      specs.push({ key: "Chip x\u1EED l\xFD", value: "Apple Bionic" });
    } else if (p.brand === "Samsung") {
      specs.push({ key: "H\u1EC7 \u0111i\u1EC1u h\xE0nh", value: "Android (One UI)" });
      specs.push({ key: "Chip x\u1EED l\xFD", value: "Exynos / Snapdragon" });
    } else {
      specs.push({ key: "H\u1EC7 \u0111i\u1EC1u h\xE0nh", value: "Android" });
      specs.push({ key: "Chip x\u1EED l\xFD", value: "\u0110ang c\u1EADp nh\u1EADt" });
    }
    specs.push({ key: "M\xE0n h\xECnh", value: "\u0110ang c\u1EADp nh\u1EADt" });
    specs.push({ key: "Camera sau", value: "\u0110ang c\u1EADp nh\u1EADt" });
    specs.push({ key: "Camera tr\u01B0\u1EDBc", value: "\u0110ang c\u1EADp nh\u1EADt" });
    specs.push({ key: "Pin", value: "\u0110ang c\u1EADp nh\u1EADt" });
    specs.push({ key: "K\u1EBFt n\u1ED1i", value: "5G, WiFi 6, Bluetooth 5.0" });
    specs.push({ key: "B\u1EA3o h\xE0nh", value: "12 th\xE1ng ch\xEDnh h\xE3ng" });
    if (p.specifications) {
      const existingSpecs = Object.entries(p.specifications).map(([key, value]) => ({ key, value: String(value) }));
      existingSpecs.forEach((spec) => {
        const index = specs.findIndex((s) => s.key.toLowerCase() === spec.key.toLowerCase());
        if (index >= 0) {
          specs[index] = spec;
        } else {
          specs.push(spec);
        }
      });
    }
    return specs;
  }
  static {
    this.\u0275fac = function ProductDetailComponent_Factory(t) {
      return new (t || _ProductDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(WishlistService), \u0275\u0275directiveInject(CompareService), \u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductDetailComponent, selectors: [["app-product-detail"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 2, vars: 1, consts: [[1, "loading-page"], [1, "product-detail-page"], [1, "container"], [1, "breadcrumb"], ["routerLink", "/"], ["routerLink", "/products"], [1, "product-detail"], [1, "product-gallery"], [1, "main-image"], [1, "badge"], [3, "error", "src", "alt"], [1, "thumbnails"], [1, "product-info"], [1, "brand"], [1, "name"], [1, "price-section"], [1, "current-price"], [1, "quick-specs"], [1, "quick-spec"], [1, "stock-info"], [1, "in-stock"], [1, "add-to-cart-section"], [1, "quantity-selector"], [3, "click", "disabled"], ["type", "number", "min", "1", 3, "ngModelChange", "ngModel", "max"], [1, "btn", "btn-primary", "btn-lg", 3, "click", "disabled"], [1, "material-icons"], [1, "buy-now-section"], [1, "btn", "btn-buy-now", "btn-lg", 3, "click", "disabled"], [1, "action-extras"], [1, "extra-btn", 3, "click"], [1, "features"], [1, "feature"], [1, "product-tabs"], [1, "tabs"], [3, "click"], [1, "tab-content"], [1, "description"], [1, "specs-table"], [1, "reviews"], [1, "thumb", 3, "click"], ["alt", "Main", 3, "src"], [1, "thumb", 3, "active"], ["alt", "Gallery", 3, "src"], [1, "original-price"], [1, "discount-badge"], [1, "out-of-stock"], [1, "highlights"], [1, "box-contents"], [1, "spec-row"], [1, "spec-label"], [1, "spec-value"], [1, "review-item"], [1, "review-header"], [1, "reviewer"], [1, "rating"], [1, "review-content"], [1, "no-reviews"]], template: function ProductDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ProductDetailComponent_Conditional_0_Template, 2, 0, "div", 0)(1, ProductDetailComponent_Conditional_1_Template, 93, 35);
      }
      if (rf & 2) {
        \u0275\u0275conditional(0, ctx.loading() ? 0 : ctx.product() ? 1 : -1);
      }
    }, dependencies: [RouterLink, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, MinValidator, MaxValidator, NgModel], styles: ['\n\n.loading-page[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 400px;\n}\n.product-detail-page[_ngcontent-%COMP%] {\n  padding: 40px 0;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 30px;\n  font-size: 14px;\n  color: var(--text-secondary);\n}\n.breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n}\n.breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n}\n.product-detail[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 60px;\n  margin-bottom: 60px;\n}\n.main-image[_ngcontent-%COMP%] {\n  position: relative;\n  background: white;\n  border-radius: var(--border-radius);\n  padding: 20px;\n  min-height: 400px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.main-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 100%;\n  height: auto;\n  max-height: 500px;\n  object-fit: contain;\n}\n.main-image[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 20px;\n  left: 20px;\n  z-index: 10;\n  background: var(--danger);\n  color: white;\n  padding: 6px 12px;\n  border-radius: 4px;\n  font-size: 14px;\n  font-weight: 600;\n}\n.thumbnails[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-top: 16px;\n}\n.thumb[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border: 2px solid var(--border-color);\n  border-radius: var(--border-radius-sm);\n  padding: 4px;\n  cursor: pointer;\n  background: white;\n}\n.thumb.active[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n}\n.thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.product-info[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-light);\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n.product-info[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  margin: 12px 0 20px;\n}\n.price-section[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 24px;\n}\n.current-price[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 700;\n  color: var(--danger);\n}\n.original-price[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: var(--text-light);\n  text-decoration: line-through;\n}\n.discount-badge[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: white;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 14px;\n  font-weight: 600;\n}\n.quick-specs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n  margin-bottom: 20px;\n  padding: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #f0f9ff,\n      #e0f2fe);\n  border-radius: var(--border-radius);\n}\n.quick-spec[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 16px;\n  background: white;\n  border-radius: 20px;\n  font-weight: 500;\n  font-size: 14px;\n}\n.quick-spec[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--primary);\n}\n.stock-info[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.in-stock[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--success);\n}\n.out-of-stock[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--danger);\n}\n.add-to-cart-section[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n.buy-now-section[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.btn-buy-now[_ngcontent-%COMP%] {\n  width: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      #f97316,\n      #ea580c);\n  color: white;\n  border: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  font-size: 18px;\n  font-weight: 600;\n  padding: 16px 32px;\n}\n.btn-buy-now[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #ea580c,\n      #dc2626);\n}\n.btn-buy-now[_ngcontent-%COMP%]:disabled {\n  background: #ddd;\n  cursor: not-allowed;\n}\n.quantity-selector[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border: 1px solid var(--border-color);\n  border-radius: var(--border-radius-sm);\n}\n.quantity-selector[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: none;\n  background: none;\n  font-size: 20px;\n  cursor: pointer;\n}\n.quantity-selector[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.quantity-selector[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 60px;\n  text-align: center;\n  border: none;\n  font-size: 16px;\n  font-weight: 600;\n}\n.features[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 20px;\n  background: var(--bg-secondary);\n  border-radius: var(--border-radius);\n}\n.feature[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--text-secondary);\n}\n.feature[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.product-tabs[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: var(--border-radius);\n  padding: 30px;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  border-bottom: 1px solid var(--border-color);\n  margin-bottom: 24px;\n}\n.tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 12px 24px;\n  border: none;\n  background: none;\n  font-size: 15px;\n  font-weight: 500;\n  color: var(--text-secondary);\n  cursor: pointer;\n  position: relative;\n}\n.tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  bottom: -1px;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: var(--primary);\n}\n.description[_ngcontent-%COMP%] {\n  line-height: 1.8;\n}\n.description[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 22px;\n  margin-bottom: 16px;\n  color: var(--primary);\n}\n.description[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin: 24px 0 12px;\n  color: var(--text-primary);\n}\n.description[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  color: var(--text-secondary);\n}\n.highlights[_ngcontent-%COMP%], .box-contents[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n}\n.highlights[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], .box-contents[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  position: relative;\n  padding-left: 28px;\n  margin-bottom: 10px;\n  color: var(--text-secondary);\n}\n.highlights[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  content: "\\2713";\n  position: absolute;\n  left: 0;\n  color: var(--success);\n  font-weight: bold;\n}\n.box-contents[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  content: "\\1f4e6";\n  position: absolute;\n  left: 0;\n}\n.specs-table[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1px;\n  background: var(--border-color);\n  border-radius: var(--border-radius);\n  overflow: hidden;\n}\n.spec-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  background: white;\n}\n.spec-row[_ngcontent-%COMP%]:nth-child(odd) {\n  background: #fafafa;\n}\n.spec-label[_ngcontent-%COMP%], .spec-value[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n}\n.spec-label[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.05);\n  font-weight: 600;\n  color: var(--text-primary);\n}\n.spec-value[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n}\n.review-item[_ngcontent-%COMP%] {\n  padding: 16px 0;\n  border-bottom: 1px solid var(--border-color);\n}\n.review-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 8px;\n}\n.reviewer[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.no-reviews[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  text-align: center;\n  padding: 40px;\n}\n@media (max-width: 768px) {\n  .product-detail[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 30px;\n  }\n  .quick-specs[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n.action-extras[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-top: 16px;\n  flex-wrap: wrap;\n}\n.extra-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 18px;\n  border-radius: 10px;\n  border: 1.5px solid var(--border-color);\n  background: white;\n  color: var(--text-secondary);\n  font-size: 14px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s;\n  flex: 1;\n  justify-content: center;\n}\n.extra-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.extra-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary);\n  color: var(--primary);\n  background: #eff6ff;\n}\n.extra-btn.wishlisted[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n  color: #ef4444;\n  background: #fff1f2;\n}\n.extra-btn.compared[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  color: var(--primary);\n  background: #eff6ff;\n}\n/*# sourceMappingURL=product-detail.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductDetailComponent, { className: "ProductDetailComponent", filePath: "src\\app\\features\\products\\product-detail\\product-detail.component.ts", lineNumber: 681 });
})();
export {
  ProductDetailComponent
};
//# sourceMappingURL=chunk-TMXF3FOT.js.map
