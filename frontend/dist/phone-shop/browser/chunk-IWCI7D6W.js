import {
  ProductService
} from "./chunk-ZL7SLYSM.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-PRADD63G.js";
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
import {
  __spreadValues
} from "./chunk-GLLL6ZVE.js";

// src/app/features/admin/product-management/product-management.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ProductManagementComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 10);
    \u0275\u0275text(2, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd()();
  }
}
function ProductManagementComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 11);
    \u0275\u0275text(2, "Kh\xF4ng c\xF3 s\u1EA3n ph\u1EA9m n\xE0o");
    \u0275\u0275elementEnd()();
  }
}
function ProductManagementComponent_Conditional_33_For_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(product_r2.price));
  }
}
function ProductManagementComponent_Conditional_33_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275element(4, "img", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "div", 13);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 14);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "div", 15);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, ProductManagementComponent_Conditional_33_For_1_Conditional_15_Template, 2, 1, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td")(17, "span", 17);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td")(20, "span", 18);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "td")(23, "div", 19)(24, "button", 20);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_33_For_1_Template_button_click_24_listener() {
      const product_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openEditModal(product_r2));
    });
    \u0275\u0275elementStart(25, "span", 3);
    \u0275\u0275text(26, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 21);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_33_For_1_Template_button_click_27_listener() {
      const product_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.deleteProduct(product_r2.id));
    });
    \u0275\u0275elementStart(28, "span", 3);
    \u0275\u0275text(29, "delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const product_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r2.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", product_r2.imageUrl || "https://via.placeholder.com/50", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("SKU: ", product_r2.sku || "N/A", "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r2.brand);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(product_r2.salePrice || product_r2.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(15, product_r2.salePrice ? 15 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("low-stock", product_r2.stockQuantity < product_r2.lowStockThreshold);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", product_r2.stockQuantity, " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", product_r2.isActive)("inactive", !product_r2.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", product_r2.isActive ? "\u0110ang b\xE1n" : "Ng\u1EEBng b\xE1n", " ");
  }
}
function ProductManagementComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ProductManagementComponent_Conditional_33_For_1_Template, 30, 15, "tr", null, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.products());
  }
}
function ProductManagementComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "button", 22);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_34_Template_button_click_1_listener() {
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
    \u0275\u0275elementStart(6, "button", 22);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_34_Template_button_click_6_listener() {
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
function ProductManagementComponent_Conditional_35_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "img", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.editProduct.imageUrl, \u0275\u0275sanitizeUrl);
  }
}
function ProductManagementComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_35_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 24);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_35_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 25)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 26);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_35_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(6, "span", 3);
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 27)(9, "div", 28)(10, "label", 29);
    \u0275\u0275text(11, "T\xEAn s\u1EA3n ph\u1EA9m *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.name, $event) || (ctx_r2.editProduct.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 31)(14, "div", 28)(15, "label", 29);
    \u0275\u0275text(16, "Th\u01B0\u01A1ng hi\u1EC7u");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.brand, $event) || (ctx_r2.editProduct.brand = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 28)(19, "label", 29);
    \u0275\u0275text(20, "SKU");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.sku, $event) || (ctx_r2.editProduct.sku = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 31)(23, "div", 28)(24, "label", 29);
    \u0275\u0275text(25, "Gi\xE1 *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.price, $event) || (ctx_r2.editProduct.price = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 28)(28, "label", 29);
    \u0275\u0275text(29, "Gi\xE1 khuy\u1EBFn m\xE3i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.salePrice, $event) || (ctx_r2.editProduct.salePrice = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 31)(32, "div", 28)(33, "label", 29);
    \u0275\u0275text(34, "S\u1ED1 l\u01B0\u1EE3ng t\u1ED3n kho");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_35_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.stockQuantity, $event) || (ctx_r2.editProduct.stockQuantity = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 28)(37, "label", 29);
    \u0275\u0275text(38, "M\xE0u s\u1EAFc");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.color, $event) || (ctx_r2.editProduct.color = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 31)(41, "div", 28)(42, "label", 29);
    \u0275\u0275text(43, "B\u1ED9 nh\u1EDB");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "input", 33);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_44_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.storage, $event) || (ctx_r2.editProduct.storage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 28)(46, "label", 29);
    \u0275\u0275text(47, "RAM");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 34);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_48_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.ram, $event) || (ctx_r2.editProduct.ram = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 28)(50, "label", 29);
    \u0275\u0275text(51, "Link h\xECnh \u1EA3nh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "input", 35);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_52_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.imageUrl, $event) || (ctx_r2.editProduct.imageUrl = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(53, ProductManagementComponent_Conditional_35_Conditional_53_Template, 2, 1, "div", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 28)(55, "label", 29);
    \u0275\u0275text(56, "M\xF4 t\u1EA3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "textarea", 37);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_textarea_ngModelChange_57_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.description, $event) || (ctx_r2.editProduct.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 28)(59, "label", 38)(60, "input", 39);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_60_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.isActive, $event) || (ctx_r2.editProduct.isActive = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(61, " \u0110ang b\xE1n ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "label", 38)(63, "input", 39);
    \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Conditional_35_Template_input_ngModelChange_63_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.editProduct.isFeatured, $event) || (ctx_r2.editProduct.isFeatured = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(64, " S\u1EA3n ph\u1EA9m n\u1ED5i b\u1EADt ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(65, "div", 40)(66, "button", 41);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_35_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(67, "H\u1EE7y");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "button", 42);
    \u0275\u0275listener("click", function ProductManagementComponent_Conditional_35_Template_button_click_68_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveProduct());
    });
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.isEditMode ? "Ch\u1EC9nh s\u1EEDa s\u1EA3n ph\u1EA9m" : "Th\xEAm s\u1EA3n ph\u1EA9m m\u1EDBi");
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.name);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.brand);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.sku);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.price);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.salePrice);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.stockQuantity);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.color);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.storage);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.ram);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.imageUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(53, ctx_r2.editProduct.imageUrl ? 53 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.description);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.isActive);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editProduct.isFeatured);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r2.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.saving ? "\u0110ang l\u01B0u..." : ctx_r2.isEditMode ? "C\u1EADp nh\u1EADt" : "Th\xEAm s\u1EA3n ph\u1EA9m", " ");
  }
}
var ProductManagementComponent = class _ProductManagementComponent {
  constructor(productService) {
    this.productService = productService;
    this.products = signal([]);
    this.loading = signal(true);
    this.currentPage = signal(1);
    this.totalPages = signal(1);
    this.searchQuery = "";
    this.showModal = false;
    this.isEditMode = false;
    this.saving = false;
    this.editingProductId = null;
    this.editProduct = this.getEmptyProduct();
  }
  ngOnInit() {
    this.loadProducts();
  }
  getEmptyProduct() {
    return {
      name: "",
      brand: "",
      sku: "",
      price: 0,
      salePrice: void 0,
      stockQuantity: 0,
      description: "",
      imageUrl: "",
      color: "",
      storage: "",
      ram: "",
      isActive: true,
      isFeatured: false
    };
  }
  loadProducts() {
    this.loading.set(true);
    this.productService.getProducts({
      page: this.currentPage(),
      limit: 10,
      search: this.searchQuery || void 0
    }).subscribe({
      next: (response) => {
        this.products.set(response.data);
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
    this.loadProducts();
  }
  openAddModal() {
    this.isEditMode = false;
    this.editingProductId = null;
    this.editProduct = this.getEmptyProduct();
    this.showModal = true;
  }
  openEditModal(product) {
    this.isEditMode = true;
    this.editingProductId = product.id;
    this.editProduct = __spreadValues({}, product);
    this.showModal = true;
  }
  closeModal() {
    this.showModal = false;
    this.editProduct = this.getEmptyProduct();
  }
  saveProduct() {
    if (!this.editProduct.name || !this.editProduct.price) {
      alert("Vui l\xF2ng nh\u1EADp t\xEAn v\xE0 gi\xE1 s\u1EA3n ph\u1EA9m");
      return;
    }
    this.saving = true;
    if (this.isEditMode && this.editingProductId) {
      this.productService.updateProduct(this.editingProductId, this.editProduct).subscribe({
        next: () => {
          this.saving = false;
          this.closeModal();
          this.loadProducts();
          alert("C\u1EADp nh\u1EADt s\u1EA3n ph\u1EA9m th\xE0nh c\xF4ng!");
        },
        error: (err) => {
          this.saving = false;
          alert("\u0110\xE3 c\xF3 l\u1ED7i x\u1EA3y ra khi c\u1EADp nh\u1EADt s\u1EA3n ph\u1EA9m");
        }
      });
    } else {
      this.productService.createProduct(this.editProduct).subscribe({
        next: () => {
          this.saving = false;
          this.closeModal();
          this.loadProducts();
          alert("Th\xEAm s\u1EA3n ph\u1EA9m th\xE0nh c\xF4ng!");
        },
        error: (err) => {
          this.saving = false;
          alert("\u0110\xE3 c\xF3 l\u1ED7i x\u1EA3y ra khi th\xEAm s\u1EA3n ph\u1EA9m");
        }
      });
    }
  }
  deleteProduct(id) {
    if (confirm("B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a s\u1EA3n ph\u1EA9m n\xE0y?")) {
      this.productService.deleteProduct(id).subscribe({
        next: () => this.loadProducts(),
        error: () => alert("Kh\xF4ng th\u1EC3 x\xF3a s\u1EA3n ph\u1EA9m")
      });
    }
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
  }
  static {
    this.\u0275fac = function ProductManagementComponent_Factory(t) {
      return new (t || _ProductManagementComponent)(\u0275\u0275directiveInject(ProductService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductManagementComponent, selectors: [["app-product-management"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 36, vars: 4, consts: [[1, "product-management"], [1, "toolbar"], [1, "search-box"], [1, "material-icons"], ["type", "text", "placeholder", "T\xECm ki\u1EBFm s\u1EA3n ph\u1EA9m...", 3, "ngModelChange", "keyup.enter", "ngModel"], [1, "btn", "btn-primary", 3, "click"], [1, "table-container"], [1, "data-table"], [1, "pagination"], [1, "modal-overlay"], ["colspan", "8", 1, "loading-cell"], ["colspan", "8", 1, "empty-cell"], [1, "product-thumb", 3, "src"], [1, "product-name"], [1, "product-sku"], [1, "price"], [1, "original-price"], [1, "stock"], [1, "status"], [1, "actions"], ["title", "S\u1EEDa", 1, "action-btn", "edit", 3, "click"], ["title", "X\xF3a", 1, "action-btn", "delete", 3, "click"], [1, "btn", "btn-secondary", "btn-sm", 3, "click", "disabled"], [1, "modal-overlay", 3, "click"], [1, "modal", 3, "click"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "form-group"], [1, "form-label"], ["type", "text", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-row"], ["type", "number", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "128GB", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "8GB", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "url", "placeholder", "https://...", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "image-preview"], ["rows", "3", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "checkbox-label"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "modal-footer"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", "btn-primary", 3, "click", "disabled"], ["alt", "Preview", 3, "src"]], template: function ProductManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "input", 4);
        \u0275\u0275twoWayListener("ngModelChange", function ProductManagementComponent_Template_input_ngModelChange_5_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
          return $event;
        });
        \u0275\u0275listener("keyup.enter", function ProductManagementComponent_Template_input_keyup_enter_5_listener() {
          return ctx.loadProducts();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "button", 5);
        \u0275\u0275listener("click", function ProductManagementComponent_Template_button_click_6_listener() {
          return ctx.openAddModal();
        });
        \u0275\u0275elementStart(7, "span", 3);
        \u0275\u0275text(8, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275text(9, " Th\xEAm s\u1EA3n ph\u1EA9m ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 6)(11, "table", 7)(12, "thead")(13, "tr")(14, "th");
        \u0275\u0275text(15, "ID");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "th");
        \u0275\u0275text(17, "H\xECnh \u1EA3nh");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "th");
        \u0275\u0275text(19, "T\xEAn s\u1EA3n ph\u1EA9m");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "th");
        \u0275\u0275text(21, "Th\u01B0\u01A1ng hi\u1EC7u");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "th");
        \u0275\u0275text(23, "Gi\xE1");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "th");
        \u0275\u0275text(25, "T\u1ED3n kho");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "th");
        \u0275\u0275text(27, "Tr\u1EA1ng th\xE1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "th");
        \u0275\u0275text(29, "Thao t\xE1c");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(30, "tbody");
        \u0275\u0275template(31, ProductManagementComponent_Conditional_31_Template, 3, 0, "tr")(32, ProductManagementComponent_Conditional_32_Template, 3, 0)(33, ProductManagementComponent_Conditional_33_Template, 2, 0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(34, ProductManagementComponent_Conditional_34_Template, 9, 4, "div", 8)(35, ProductManagementComponent_Conditional_35_Template, 70, 17, "div", 9);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
        \u0275\u0275advance(26);
        \u0275\u0275conditional(31, ctx.loading() ? 31 : ctx.products().length === 0 ? 32 : 33);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(34, ctx.totalPages() > 1 ? 34 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(35, ctx.showModal ? 35 : -1);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: white;\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  padding: 0 12px;\n  width: 300px;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 10px;\n  border: none;\n  outline: none;\n}\n.table-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border-color);\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  font-weight: 600;\n  font-size: 13px;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n}\n.data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.product-thumb[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  object-fit: cover;\n  border-radius: 8px;\n}\n.product-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.product-sku[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-light);\n}\n.price[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--danger);\n}\n.original-price[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-light);\n  text-decoration: line-through;\n}\n.stock[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.low-stock[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.status[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.status.active[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: var(--success);\n}\n.status.inactive[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.action-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.action-btn.edit[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.1);\n  color: var(--primary);\n}\n.action-btn.delete[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n}\n.loading-cell[_ngcontent-%COMP%], .empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px !important;\n  color: var(--text-secondary);\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  margin-top: 24px;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n.modal[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  width: 100%;\n  max-width: 700px;\n  max-height: 90vh;\n  overflow-y: auto;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border-color);\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-secondary);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 20px 24px;\n  border-top: 1px solid var(--border-color);\n}\n.image-preview[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  text-align: center;\n}\n.image-preview[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-width: 120px;\n  max-height: 120px;\n  border-radius: 8px;\n  border: 1px solid var(--border-color);\n}\n.checkbox-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin-right: 20px;\n  cursor: pointer;\n}\n.checkbox-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n/*# sourceMappingURL=product-management.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductManagementComponent, { className: "ProductManagementComponent", filePath: "src\\app\\features\\admin\\product-management\\product-management.component.ts", lineNumber: 438 });
})();
export {
  ProductManagementComponent
};
//# sourceMappingURL=chunk-IWCI7D6W.js.map
