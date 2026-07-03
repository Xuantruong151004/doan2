import {
  CategoryService
} from "./chunk-7RBMFRGA.js";
import {
  CompareService
} from "./chunk-D2YTT3JE.js";
import {
  ProductService
} from "./chunk-ZL7SLYSM.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  RadioControlValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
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
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UKAQQTWP.js";
import "./chunk-GLLL6ZVE.js";

// src/app/features/products/product-list/product-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = (a0) => ["/products", a0];
function ProductListComponent_For_22_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Gi\u1EA3m ", ctx_r2.getDiscountPercent(product_r2), "%");
  }
}
function ProductListComponent_For_22_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(product_r2.price));
  }
}
function ProductListComponent_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "a", 29);
    \u0275\u0275template(2, ProductListComponent_For_22_Conditional_2_Template, 2, 1, "span", 30);
    \u0275\u0275elementStart(3, "img", 31);
    \u0275\u0275listener("error", function ProductListComponent_For_22_Template_img_error_3_listener() {
      const product_r2 = \u0275\u0275restoreView(_r1).$implicit;
      return \u0275\u0275resetView(product_r2.imageUrl = "https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image");
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 32)(5, "a", 33);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 34)(8, "span", 35);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ProductListComponent_For_22_Conditional_10_Template, 2, 1, "span", 36);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(8, _c0, product_r2.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(2, product_r2.salePrice ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("src", product_r2.imageUrl || "https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image", \u0275\u0275sanitizeUrl)("alt", product_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(10, _c0, product_r2.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r2.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(product_r2.salePrice || product_r2.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(10, product_r2.salePrice ? 10 : -1);
  }
}
function ProductListComponent_For_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "label")(2, "input", 15);
    \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_For_40_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedCategory, $event) || (ctx_r2.selectedCategory = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function ProductListComponent_For_40_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.applyFilters());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const category_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("value", category_r5.id);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.selectedCategory);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(category_r5.name);
  }
}
function ProductListComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "label")(2, "input", 37);
    \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_For_46_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedBrand, $event) || (ctx_r2.selectedBrand = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function ProductListComponent_For_46_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.applyFilters());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const brand_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("value", brand_r7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.selectedBrand);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(brand_r7);
  }
}
function ProductListComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 38);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_58_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.searchQuery = "";
      return \u0275\u0275resetView(ctx_r2.applyFilters());
    });
    \u0275\u0275text(3, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("T\xECm ki\u1EBFm: ", ctx_r2.searchQuery, " ");
  }
}
function ProductListComponent_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "p");
    \u0275\u0275text(2, "\u0110ang t\u1EA3i s\u1EA3n ph\u1EA9m...");
    \u0275\u0275elementEnd()();
  }
}
function ProductListComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "span", 6);
    \u0275\u0275text(2, "inventory_2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Kh\xF4ng t\xECm th\u1EA5y s\u1EA3n ph\u1EA9m n\xE0o");
    \u0275\u0275elementEnd()();
  }
}
function ProductListComponent_Conditional_70_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "span", 43)(2, "span", 6);
    \u0275\u0275text(3, "compare_arrows");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 44);
    \u0275\u0275text(6, "Xem so s\xE1nh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 45);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_70_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.compareService.clearCompare());
    });
    \u0275\u0275text(8, "X\xF3a t\u1EA5t c\u1EA3");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.compareService.count(), " s\u1EA3n ph\u1EA9m \u0111ang so s\xE1nh ");
  }
}
function ProductListComponent_Conditional_70_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Gi\u1EA3m ", ctx_r2.getDiscountPercent(product_r11), "%");
  }
}
function ProductListComponent_Conditional_70_For_3_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(product_r11.price));
  }
}
function ProductListComponent_Conditional_70_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 46)(2, "a", 47);
    \u0275\u0275template(3, ProductListComponent_Conditional_70_For_3_Conditional_3_Template, 2, 1, "span", 48);
    \u0275\u0275elementStart(4, "img", 31);
    \u0275\u0275listener("error", function ProductListComponent_Conditional_70_For_3_Template_img_error_4_listener() {
      const product_r11 = \u0275\u0275restoreView(_r10).$implicit;
      return \u0275\u0275resetView(product_r11.imageUrl = "https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image");
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 49)(6, "button", 50);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_70_For_3_Template_button_click_6_listener($event) {
      const product_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleWishlist($event, product_r11));
    });
    \u0275\u0275elementStart(7, "span", 6);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 51);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_70_For_3_Template_button_click_9_listener($event) {
      const product_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleCompare($event, product_r11));
    });
    \u0275\u0275elementStart(10, "span", 6);
    \u0275\u0275text(11, "compare_arrows");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "div", 32)(13, "span", 52);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "a", 33);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 34)(18, "span", 35);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, ProductListComponent_Conditional_70_For_3_Conditional_20_Template, 2, 1, "span", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 53);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_70_For_3_Template_button_click_21_listener() {
      const product_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addToCart(product_r11));
    });
    \u0275\u0275elementStart(22, "span", 6);
    \u0275\u0275text(23, "add_shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, " Th\xEAm v\xE0o gi\u1ECF ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(14, _c0, product_r11.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(3, product_r11.salePrice ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("src", product_r11.imageUrl || "https://placehold.co/300x300/f8fafc/94a3b8?text=No+Image", \u0275\u0275sanitizeUrl)("alt", product_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r2.wishlistService.isInWishlist(product_r11.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.wishlistService.isInWishlist(product_r11.id) ? "favorite" : "favorite_border");
    \u0275\u0275advance();
    \u0275\u0275classProp("compare-active", ctx_r2.compareService.isInCompare(product_r11.id));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(product_r11.brand);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(16, _c0, product_r11.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r11.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatPrice(product_r11.salePrice || product_r11.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(20, product_r11.salePrice ? 20 : -1);
  }
}
function ProductListComponent_Conditional_70_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "button", 54);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_70_Conditional_4_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.currentPage() - 1));
    });
    \u0275\u0275elementStart(2, "span", 6);
    \u0275\u0275text(3, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 55);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 54);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_70_Conditional_4_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.currentPage() + 1));
    });
    \u0275\u0275elementStart(7, "span", 6);
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Trang ", ctx_r2.currentPage(), " / ", ctx_r2.totalPages(), "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === ctx_r2.totalPages());
  }
}
function ProductListComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProductListComponent_Conditional_70_Conditional_0_Template, 9, 1, "div", 40);
    \u0275\u0275elementStart(1, "div", 41);
    \u0275\u0275repeaterCreate(2, ProductListComponent_Conditional_70_For_3_Template, 25, 18, "div", 9, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ProductListComponent_Conditional_70_Conditional_4_Template, 9, 4, "div", 42);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(0, ctx_r2.compareService.count() > 0 ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.products());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(4, ctx_r2.totalPages() > 1 ? 4 : -1);
  }
}
var ProductListComponent = class _ProductListComponent {
  constructor(productService, categoryService, cartService, route, router, wishlistService, compareService, authService) {
    this.productService = productService;
    this.categoryService = categoryService;
    this.cartService = cartService;
    this.route = route;
    this.router = router;
    this.wishlistService = wishlistService;
    this.compareService = compareService;
    this.authService = authService;
    this.products = signal([]);
    this.flashSaleProducts = signal([]);
    this.categories = signal([]);
    this.loading = signal(true);
    this.total = signal(0);
    this.currentPage = signal(1);
    this.totalPages = signal(1);
    this.searchQuery = "";
    this.selectedCategory = null;
    this.selectedBrand = "";
    this.minPrice = null;
    this.maxPrice = null;
    this.sortOption = "createdAt-DESC";
    this.brands = ["Apple", "Samsung", "Xiaomi", "OPPO", "Vivo", "Realme"];
  }
  ngOnInit() {
    this.loadCategories();
    this.loadFlashSaleProducts();
    this.route.queryParams.subscribe((params) => {
      let changed = false;
      if (params["categoryId"] !== void 0) {
        this.selectedCategory = +params["categoryId"];
        changed = true;
      }
      if (params["search"] !== void 0) {
        this.searchQuery = params["search"];
        changed = true;
      }
      if (params["brand"] !== void 0) {
        this.selectedBrand = params["brand"];
        changed = true;
      }
      this.loadProducts();
    });
  }
  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories)
    });
  }
  loadFlashSaleProducts() {
    this.productService.getProducts({ page: 1, limit: 4, sortBy: "salePrice", sortOrder: "ASC" }).subscribe({
      next: (response) => {
        this.flashSaleProducts.set(response.data);
      }
    });
  }
  loadProducts() {
    this.loading.set(true);
    const [sortBy, sortOrder] = this.sortOption.split("-");
    const query = {
      page: this.currentPage(),
      limit: 12,
      sortBy,
      sortOrder
    };
    if (this.searchQuery)
      query.search = this.searchQuery;
    if (this.selectedCategory)
      query.categoryId = this.selectedCategory;
    if (this.selectedBrand)
      query.brand = this.selectedBrand;
    if (this.minPrice)
      query.minPrice = this.minPrice;
    if (this.maxPrice)
      query.maxPrice = this.maxPrice;
    this.productService.getProducts(query).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.total.set(response.meta?.total || 0);
        this.totalPages.set(response.meta?.totalPages || 1);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
  applyFilters() {
    this.currentPage.set(1);
    this.loadProducts();
  }
  goToPage(page) {
    this.currentPage.set(page);
    this.loadProducts();
  }
  addToCart(product) {
    if (!this.cartService.addToCart(product, 1)) {
      alert("Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 th\xEAm s\u1EA3n ph\u1EA9m v\xE0o gi\u1ECF h\xE0ng");
    }
  }
  toggleWishlist(event, product) {
    event.preventDefault();
    event.stopPropagation();
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(["/login"]);
      return;
    }
    this.wishlistService.toggle(product.id).subscribe();
  }
  toggleCompare(event, product) {
    event.preventDefault();
    event.stopPropagation();
    if (this.compareService.isInCompare(product.id)) {
      this.compareService.removeFromCompare(product.id);
    } else {
      const added = this.compareService.addToCompare(product);
      if (!added)
        alert("Ch\u1EC9 c\xF3 th\u1EC3 so s\xE1nh t\u1ED1i \u0111a 4 s\u1EA3n ph\u1EA9m");
    }
  }
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(price);
  }
  getDiscountPercent(product) {
    if (!product.salePrice)
      return 0;
    return Math.round((1 - product.salePrice / product.price) * 100);
  }
  static {
    this.\u0275fac = function ProductListComponent_Factory(t) {
      return new (t || _ProductListComponent)(\u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(CategoryService), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(WishlistService), \u0275\u0275directiveInject(CompareService), \u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductListComponent, selectors: [["app-product-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 71, vars: 8, consts: [[1, "products-page"], [1, "container"], [1, "page-header"], [1, "promo-section"], [1, "flash-sale-container"], [1, "flash-header"], [1, "material-icons"], [1, "countdown"], [1, "flash-products"], [1, "product-card"], [1, "products-header"], [1, "products-layout"], [1, "filters-sidebar"], [1, "filter-section"], [1, "filter-list"], ["type", "radio", "name", "category", 3, "ngModelChange", "change", "value", "ngModel"], [1, "price-inputs"], ["type", "number", "placeholder", "T\u1EEB", 3, "ngModelChange", "change", "ngModel"], ["type", "number", "placeholder", "\u0110\u1EBFn", 3, "ngModelChange", "change", "ngModel"], [1, "products-main"], [1, "products-toolbar"], [1, "active-filters"], [1, "filter-chip"], [3, "ngModelChange", "change", "ngModel"], ["value", "createdAt-DESC"], ["value", "price-ASC"], ["value", "price-DESC"], ["value", "name-ASC"], [1, "loading-state"], [1, "image-wrapper", 3, "routerLink"], [1, "badge", "badge-danger"], [3, "error", "src", "alt"], [1, "content"], [1, "name", 3, "routerLink"], [1, "price-wrapper"], [1, "price"], [1, "original-price"], ["type", "radio", "name", "brand", 3, "ngModelChange", "change", "value", "ngModel"], [3, "click"], [1, "empty-state"], [1, "compare-bar"], [1, "product-grid"], [1, "pagination"], [1, "compare-bar-text"], ["routerLink", "/compare", 1, "btn", "btn-primary", "btn-sm"], [1, "btn", "btn-secondary", "btn-sm", 3, "click"], [1, "image-wrapper", 2, "position", "relative"], [1, "image-link", 3, "routerLink"], [1, "badge"], [1, "card-overlay"], ["title", "Y\xEAu th\xEDch", 1, "overlay-btn", 3, "click"], ["title", "So s\xE1nh", 1, "overlay-btn", 3, "click"], [1, "brand"], [1, "btn", "btn-primary", "btn-sm", "mt-2", 3, "click"], [1, "btn", "btn-secondary", 3, "click", "disabled"], [1, "page-info"]], template: function ProductListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "h2")(7, "span", 6);
        \u0275\u0275text(8, "bolt");
        \u0275\u0275elementEnd();
        \u0275\u0275text(9, " FLASH SALE M\u1ED6I NG\xC0Y");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 7)(11, "span");
        \u0275\u0275text(12, "05");
        \u0275\u0275elementEnd();
        \u0275\u0275text(13, " Gi\u1EDD ");
        \u0275\u0275elementStart(14, "span");
        \u0275\u0275text(15, "45");
        \u0275\u0275elementEnd();
        \u0275\u0275text(16, " Ph\xFAt ");
        \u0275\u0275elementStart(17, "span");
        \u0275\u0275text(18, "30");
        \u0275\u0275elementEnd();
        \u0275\u0275text(19, " Gi\xE2y ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 8);
        \u0275\u0275repeaterCreate(21, ProductListComponent_For_22_Template, 11, 12, "div", 9, _forTrack0);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(23, "div", 10)(24, "h2");
        \u0275\u0275text(25, "T\u1EA5t c\u1EA3 s\u1EA3n ph\u1EA9m");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "p");
        \u0275\u0275text(27);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "div", 11)(29, "aside", 12)(30, "div", 13)(31, "h3");
        \u0275\u0275text(32, "Danh m\u1EE5c");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "ul", 14)(34, "li")(35, "label")(36, "input", 15);
        \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Template_input_ngModelChange_36_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.selectedCategory, $event) || (ctx.selectedCategory = $event);
          return $event;
        });
        \u0275\u0275listener("change", function ProductListComponent_Template_input_change_36_listener() {
          return ctx.applyFilters();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "span");
        \u0275\u0275text(38, "T\u1EA5t c\u1EA3");
        \u0275\u0275elementEnd()()();
        \u0275\u0275repeaterCreate(39, ProductListComponent_For_40_Template, 5, 3, "li", null, _forTrack0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(41, "div", 13)(42, "h3");
        \u0275\u0275text(43, "Th\u01B0\u01A1ng hi\u1EC7u");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "ul", 14);
        \u0275\u0275repeaterCreate(45, ProductListComponent_For_46_Template, 5, 3, "li", null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "div", 13)(48, "h3");
        \u0275\u0275text(49, "Kho\u1EA3ng gi\xE1");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "div", 16)(51, "input", 17);
        \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Template_input_ngModelChange_51_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.minPrice, $event) || (ctx.minPrice = $event);
          return $event;
        });
        \u0275\u0275listener("change", function ProductListComponent_Template_input_change_51_listener() {
          return ctx.applyFilters();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "span");
        \u0275\u0275text(53, "-");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "input", 18);
        \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Template_input_ngModelChange_54_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.maxPrice, $event) || (ctx.maxPrice = $event);
          return $event;
        });
        \u0275\u0275listener("change", function ProductListComponent_Template_input_change_54_listener() {
          return ctx.applyFilters();
        });
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(55, "div", 19)(56, "div", 20)(57, "div", 21);
        \u0275\u0275template(58, ProductListComponent_Conditional_58_Template, 4, 1, "span", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "select", 23);
        \u0275\u0275twoWayListener("ngModelChange", function ProductListComponent_Template_select_ngModelChange_59_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.sortOption, $event) || (ctx.sortOption = $event);
          return $event;
        });
        \u0275\u0275listener("change", function ProductListComponent_Template_select_change_59_listener() {
          return ctx.applyFilters();
        });
        \u0275\u0275elementStart(60, "option", 24);
        \u0275\u0275text(61, "M\u1EDBi nh\u1EA5t");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(62, "option", 25);
        \u0275\u0275text(63, "Gi\xE1 th\u1EA5p \u0111\u1EBFn cao");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(64, "option", 26);
        \u0275\u0275text(65, "Gi\xE1 cao \u0111\u1EBFn th\u1EA5p");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "option", 27);
        \u0275\u0275text(67, "T\xEAn A-Z");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(68, ProductListComponent_Conditional_68_Template, 3, 0, "div", 28)(69, ProductListComponent_Conditional_69_Template, 5, 0)(70, ProductListComponent_Conditional_70_Template, 5, 2);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(21);
        \u0275\u0275repeater(ctx.flashSaleProducts());
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1("", ctx.total(), " s\u1EA3n ph\u1EA9m \u0111\u01B0\u1EE3c t\xECm th\u1EA5y");
        \u0275\u0275advance(9);
        \u0275\u0275property("value", null);
        \u0275\u0275twoWayProperty("ngModel", ctx.selectedCategory);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.categories());
        \u0275\u0275advance(6);
        \u0275\u0275repeater(ctx.brands);
        \u0275\u0275advance(6);
        \u0275\u0275twoWayProperty("ngModel", ctx.minPrice);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.maxPrice);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(58, ctx.searchQuery ? 58 : -1);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.sortOption);
        \u0275\u0275advance(9);
        \u0275\u0275conditional(68, ctx.loading() ? 68 : ctx.products().length === 0 ? 69 : 70);
      }
    }, dependencies: [RouterLink, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.products-page[_ngcontent-%COMP%] {\n  padding: 40px 0;\n}\n.products-page[_ngcontent-%COMP%] {\n  padding: 20px 0 60px 0;\n}\n.promo-section[_ngcontent-%COMP%] {\n  margin-bottom: 40px;\n}\n.main-banner[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n  margin-bottom: 24px;\n}\n.banner-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: auto;\n  display: block;\n  transition: transform 0.5s;\n}\n.main-banner[_ngcontent-%COMP%]:hover   .banner-img[_ngcontent-%COMP%] {\n  transform: scale(1.02);\n}\n.flash-sale-container[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f05123 0%,\n      #ff7e5a 100%);\n  border-radius: 16px;\n  padding: 2px;\n  box-shadow: 0 10px 25px rgba(240, 81, 35, 0.2);\n}\n.flash-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  color: white;\n}\n.flash-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 20px;\n  font-weight: 800;\n  margin: 0;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n.flash-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: #ffd700;\n}\n.countdown[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 600;\n  font-size: 14px;\n}\n.countdown[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: #0f172a;\n  color: white;\n  padding: 6px 10px;\n  border-radius: 6px;\n  font-size: 16px;\n}\n.flash-products[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  padding: 16px;\n  background: rgba(255, 255, 255, 0.95);\n  border-radius: 0 0 14px 14px;\n}\n.products-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  margin-bottom: 24px;\n  padding-bottom: 16px;\n  border-bottom: 2px solid var(--border-color);\n}\n.products-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-primary);\n  margin: 0;\n}\n.products-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n}\n.products-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n}\n.filters-sidebar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 90px;\n  height: fit-content;\n}\n.filter-section[_ngcontent-%COMP%] {\n  background: white;\n  padding: 20px;\n  border-radius: var(--border-radius);\n  margin-bottom: 20px;\n}\n.filter-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  margin-bottom: 16px;\n}\n.filter-list[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.filter-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n}\n.filter-list[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n}\n.price-inputs[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.price-inputs[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px;\n  border: 1px solid var(--border-color);\n  border-radius: var(--border-radius-sm);\n}\n.products-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.active-filters[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.filter-chip[_ngcontent-%COMP%] {\n  background: #fff1f2;\n  color: var(--danger);\n  padding: 6px 12px;\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.filter-chip[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--danger);\n  cursor: pointer;\n  font-size: 16px;\n}\n.products-toolbar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  border: 1px solid var(--border-color);\n  border-radius: var(--border-radius-sm);\n  background: white;\n}\n.loading-state[_ngcontent-%COMP%], .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-secondary);\n}\n.empty-state[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 64px;\n  margin-bottom: 16px;\n  color: var(--text-light);\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  margin-top: 40px;\n}\n.page-info[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n@media (max-width: 768px) {\n  .products-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .filters-sidebar[_ngcontent-%COMP%] {\n    position: static;\n    display: none;\n  }\n}\n.image-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n}\n.image-link[_ngcontent-%COMP%] {\n  display: block;\n  position: relative;\n}\n.card-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  opacity: 0;\n  transform: translateX(8px);\n  transition: opacity 0.2s, transform 0.2s;\n}\n.product-card[_ngcontent-%COMP%]:hover   .card-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateX(0);\n}\n.overlay-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: none;\n  background: white;\n  color: var(--text-secondary);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);\n  transition: all 0.2s;\n}\n.overlay-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.overlay-btn[_ngcontent-%COMP%]:hover, .overlay-btn.active[_ngcontent-%COMP%] {\n  background: #ef4444;\n  color: white;\n}\n.overlay-btn.compare-active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n}\n.compare-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #dbeafe,\n      #eff6ff);\n  border: 1px solid #bfdbfe;\n  border-radius: 10px;\n  margin-bottom: 20px;\n}\n.compare-bar-text[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 600;\n  font-size: 14px;\n  color: var(--primary);\n  flex: 1;\n}\n.compare-bar-text[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n/*# sourceMappingURL=product-list.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductListComponent, { className: "ProductListComponent", filePath: "src\\app\\features\\products\\product-list\\product-list.component.ts", lineNumber: 517 });
})();
export {
  ProductListComponent
};
//# sourceMappingURL=chunk-J5GPUI7K.js.map
