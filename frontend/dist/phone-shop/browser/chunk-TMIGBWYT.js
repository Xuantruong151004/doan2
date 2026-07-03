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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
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

// src/app/features/admin/review-management/review-management.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ReviewManagementComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 19);
    \u0275\u0275text(2, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd()();
  }
}
function ReviewManagementComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 20)(2, "span", 14);
    \u0275\u0275text(3, "rate_review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Kh\xF4ng c\xF3 \u0111\xE1nh gi\xE1 n\xE0o");
    \u0275\u0275elementEnd()()();
  }
}
function ReviewManagementComponent_Conditional_49_For_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(review_r2.title);
  }
}
function ReviewManagementComponent_Conditional_49_For_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "span", 14);
    \u0275\u0275text(2, "reply");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "em");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const review_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(review_r2.adminResponse);
  }
}
function ReviewManagementComponent_Conditional_49_For_1_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1, "\u2713 \u0110\xE3 mua");
    \u0275\u0275elementEnd();
  }
}
function ReviewManagementComponent_Conditional_49_For_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_49_For_1_Conditional_31_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const review_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.approveReview(review_r2.id));
    });
    \u0275\u0275elementStart(1, "span", 14);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd()();
  }
}
function ReviewManagementComponent_Conditional_49_For_1_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_49_For_1_Conditional_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const review_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.rejectReview(review_r2.id));
    });
    \u0275\u0275elementStart(1, "span", 14);
    \u0275\u0275text(2, "unpublished");
    \u0275\u0275elementEnd()();
  }
}
function ReviewManagementComponent_Conditional_49_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 21)(3, "span", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "td")(6, "div", 23)(7, "span", 24);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 25);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "td")(12, "div", 26)(13, "span", 27);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 28);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "td")(18, "div", 29);
    \u0275\u0275template(19, ReviewManagementComponent_Conditional_49_For_1_Conditional_19_Template, 2, 1, "strong");
    \u0275\u0275elementStart(20, "p");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, ReviewManagementComponent_Conditional_49_For_1_Conditional_22_Template, 5, 1, "div", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "td")(26, "span", 31);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, ReviewManagementComponent_Conditional_49_For_1_Conditional_28_Template, 2, 0, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "td")(30, "div", 33);
    \u0275\u0275template(31, ReviewManagementComponent_Conditional_49_For_1_Conditional_31_Template, 3, 0, "button", 34)(32, ReviewManagementComponent_Conditional_49_For_1_Conditional_32_Template, 3, 0);
    \u0275\u0275elementStart(33, "button", 35);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_49_For_1_Template_button_click_33_listener() {
      const review_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openReplyModal(review_r2));
    });
    \u0275\u0275elementStart(34, "span", 14);
    \u0275\u0275text(35, "reply");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "button", 36);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_49_For_1_Template_button_click_36_listener() {
      const review_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.deleteReview(review_r2.id));
    });
    \u0275\u0275elementStart(37, "span", 14);
    \u0275\u0275text(38, "delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const review_r2 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((review_r2.product == null ? null : review_r2.product.name) || "S\u1EA3n ph\u1EA9m #" + review_r2.productId);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((review_r2.user == null ? null : review_r2.user.fullName) || "Kh\xE1ch h\xE0ng");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(review_r2.user == null ? null : review_r2.user.email);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.getStars(review_r2.rating));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", review_r2.rating, "/5");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(19, review_r2.title ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(review_r2.comment || "(Kh\xF4ng c\xF3 n\u1ED9i dung)");
    \u0275\u0275advance();
    \u0275\u0275conditional(22, review_r2.adminResponse ? 22 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.formatDate(review_r2.createdAt));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("approved", review_r2.isApproved)("pending", !review_r2.isApproved);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", review_r2.isApproved ? "\u0110\xE3 duy\u1EC7t" : "Ch\u1EDD duy\u1EC7t", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(28, review_r2.isVerifiedPurchase ? 28 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(31, !review_r2.isApproved ? 31 : 32);
  }
}
function ReviewManagementComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReviewManagementComponent_Conditional_49_For_1_Template, 39, 16, "tr", null, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r3.reviews());
  }
}
function ReviewManagementComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "button", 39);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_50_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() - 1));
    });
    \u0275\u0275elementStart(2, "span", 14);
    \u0275\u0275text(3, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 39);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_50_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.goToPage(ctx_r3.currentPage() + 1));
    });
    \u0275\u0275elementStart(7, "span", 14);
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Trang ", ctx_r3.currentPage(), " / ", ctx_r3.totalPages(), "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage() === ctx_r3.totalPages());
  }
}
function ReviewManagementComponent_Conditional_51_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "div", 26)(2, "span", 27);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 52);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.getStars(ctx_r3.selectedReview.rating));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.selectedReview.user == null ? null : ctx_r3.selectedReview.user.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.selectedReview.comment);
  }
}
function ReviewManagementComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_51_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeReplyModal());
    });
    \u0275\u0275elementStart(1, "div", 41);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_51_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 42)(3, "h2");
    \u0275\u0275text(4, "Ph\u1EA3n h\u1ED3i \u0111\xE1nh gi\xE1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 43);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_51_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeReplyModal());
    });
    \u0275\u0275elementStart(6, "span", 14);
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 44);
    \u0275\u0275template(9, ReviewManagementComponent_Conditional_51_Conditional_9_Template, 8, 3, "div", 45);
    \u0275\u0275elementStart(10, "div", 46)(11, "label", 47);
    \u0275\u0275text(12, "Ph\u1EA3n h\u1ED3i c\u1EE7a Admin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "textarea", 48);
    \u0275\u0275twoWayListener("ngModelChange", function ReviewManagementComponent_Conditional_51_Template_textarea_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.replyText, $event) || (ctx_r3.replyText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 49)(15, "button", 50);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_51_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeReplyModal());
    });
    \u0275\u0275text(16, "H\u1EE7y");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 51);
    \u0275\u0275listener("click", function ReviewManagementComponent_Conditional_51_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.submitReply());
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275conditional(9, ctx_r3.selectedReview ? 9 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.replyText);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r3.replyText.trim() || ctx_r3.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.saving ? "\u0110ang g\u1EEDi..." : "G\u1EEDi ph\u1EA3n h\u1ED3i", " ");
  }
}
var ReviewManagementComponent = class _ReviewManagementComponent {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/reviews`;
    this.reviews = signal([]);
    this.loading = signal(true);
    this.currentPage = signal(1);
    this.totalPages = signal(1);
    this.pendingCount = signal(0);
    this.filterStatus = "";
    this.filterRating = "";
    this.showReplyModal = false;
    this.selectedReview = null;
    this.replyText = "";
    this.saving = false;
  }
  ngOnInit() {
    this.loadReviews();
  }
  loadReviews() {
    this.loading.set(true);
    const params = { page: this.currentPage(), limit: 15 };
    if (this.filterStatus === "approved")
      params.isApproved = "true";
    if (this.filterStatus === "pending")
      params.isApproved = "false";
    if (this.filterRating)
      params.rating = this.filterRating;
    this.http.get(`${this.apiUrl}/admin`, { params }).subscribe({
      next: (res) => {
        this.reviews.set(res.data || res);
        this.totalPages.set(res.meta?.totalPages || 1);
        this.pendingCount.set((res.data || res).filter((r) => !r.isApproved).length);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
  approveReview(id) {
    this.http.patch(`${this.apiUrl}/${id}/approve`, {}).subscribe({
      next: () => this.loadReviews(),
      error: () => alert("Kh\xF4ng th\u1EC3 duy\u1EC7t \u0111\xE1nh gi\xE1")
    });
  }
  rejectReview(id) {
    if (confirm("\u1EA8n \u0111\xE1nh gi\xE1 n\xE0y?")) {
      this.http.patch(`${this.apiUrl}/${id}/reject`, {}).subscribe({
        next: () => this.loadReviews(),
        error: () => alert("Kh\xF4ng th\u1EC3 \u1EA9n \u0111\xE1nh gi\xE1")
      });
    }
  }
  deleteReview(id) {
    if (confirm("X\xF3a v\u0129nh vi\u1EC5n \u0111\xE1nh gi\xE1 n\xE0y?")) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => this.loadReviews(),
        error: () => alert("Kh\xF4ng th\u1EC3 x\xF3a \u0111\xE1nh gi\xE1")
      });
    }
  }
  openReplyModal(review) {
    this.selectedReview = review;
    this.replyText = review.adminResponse || "";
    this.showReplyModal = true;
  }
  closeReplyModal() {
    this.showReplyModal = false;
    this.selectedReview = null;
    this.replyText = "";
  }
  submitReply() {
    if (!this.selectedReview || !this.replyText.trim())
      return;
    this.saving = true;
    this.http.patch(`${this.apiUrl}/${this.selectedReview.id}/respond`, { adminResponse: this.replyText }).subscribe({
      next: () => {
        this.saving = false;
        this.closeReplyModal();
        this.loadReviews();
      },
      error: () => {
        this.saving = false;
        alert("Kh\xF4ng th\u1EC3 g\u1EEDi ph\u1EA3n h\u1ED3i");
      }
    });
  }
  goToPage(page) {
    this.currentPage.set(page);
    this.loadReviews();
  }
  getStars(rating) {
    return "\u2605".repeat(rating) + "\u2606".repeat(5 - rating);
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("vi-VN");
  }
  static {
    this.\u0275fac = function ReviewManagementComponent_Factory(t) {
      return new (t || _ReviewManagementComponent)(\u0275\u0275directiveInject(HttpClient));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReviewManagementComponent, selectors: [["app-review-management"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 52, vars: 6, consts: [[1, "review-management"], [1, "toolbar"], [1, "filters"], [3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "pending"], ["value", "approved"], ["value", "5"], ["value", "4"], ["value", "3"], ["value", "2"], ["value", "1"], [1, "toolbar-stats"], [1, "stat-chip", "pending"], [1, "material-icons"], [1, "table-container"], [1, "data-table"], [1, "pagination"], [1, "modal-overlay"], ["colspan", "7", 1, "loading-cell"], ["colspan", "7", 1, "empty-cell"], [1, "product-info"], [1, "product-name"], [1, "user-info"], [1, "user-name"], [1, "user-email"], [1, "rating-display"], [1, "stars"], [1, "rating-num"], [1, "review-content"], [1, "admin-response-preview"], [1, "status-badge"], [1, "verified-badge"], [1, "actions"], ["title", "Duy\u1EC7t", 1, "action-btn", "approve"], ["title", "Ph\u1EA3n h\u1ED3i", 1, "action-btn", "reply", 3, "click"], ["title", "X\xF3a", 1, "action-btn", "delete", 3, "click"], ["title", "Duy\u1EC7t", 1, "action-btn", "approve", 3, "click"], ["title", "\u1EA8n", 1, "action-btn", "reject", 3, "click"], [1, "btn", "btn-secondary", "btn-sm", 3, "click", "disabled"], [1, "modal-overlay", 3, "click"], [1, "modal", 3, "click"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "review-summary"], [1, "form-group"], [1, "form-label"], ["rows", "4", "placeholder", "Nh\u1EADp ph\u1EA3n h\u1ED3i c\u1EE7a b\u1EA1n...", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "modal-footer"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", "btn-primary", 3, "click", "disabled"], [1, "review-text"]], template: function ReviewManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "select", 3);
        \u0275\u0275twoWayListener("ngModelChange", function ReviewManagementComponent_Template_select_ngModelChange_3_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
          return $event;
        });
        \u0275\u0275listener("change", function ReviewManagementComponent_Template_select_change_3_listener() {
          return ctx.loadReviews();
        });
        \u0275\u0275elementStart(4, "option", 4);
        \u0275\u0275text(5, "T\u1EA5t c\u1EA3 \u0111\xE1nh gi\xE1");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "option", 5);
        \u0275\u0275text(7, "Ch\u1EDD duy\u1EC7t");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "option", 6);
        \u0275\u0275text(9, "\u0110\xE3 duy\u1EC7t");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "select", 3);
        \u0275\u0275twoWayListener("ngModelChange", function ReviewManagementComponent_Template_select_ngModelChange_10_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filterRating, $event) || (ctx.filterRating = $event);
          return $event;
        });
        \u0275\u0275listener("change", function ReviewManagementComponent_Template_select_change_10_listener() {
          return ctx.loadReviews();
        });
        \u0275\u0275elementStart(11, "option", 4);
        \u0275\u0275text(12, "T\u1EA5t c\u1EA3 sao");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "option", 7);
        \u0275\u0275text(14, "5 sao");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "option", 8);
        \u0275\u0275text(16, "4 sao");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "option", 9);
        \u0275\u0275text(18, "3 sao");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "option", 10);
        \u0275\u0275text(20, "2 sao");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "option", 11);
        \u0275\u0275text(22, "1 sao");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 12)(24, "span", 13)(25, "span", 14);
        \u0275\u0275text(26, "pending");
        \u0275\u0275elementEnd();
        \u0275\u0275text(27);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(28, "div", 15)(29, "table", 16)(30, "thead")(31, "tr")(32, "th");
        \u0275\u0275text(33, "S\u1EA3n ph\u1EA9m");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "th");
        \u0275\u0275text(35, "Kh\xE1ch h\xE0ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "th");
        \u0275\u0275text(37, "\u0110\xE1nh gi\xE1");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(38, "th");
        \u0275\u0275text(39, "N\u1ED9i dung");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "th");
        \u0275\u0275text(41, "Ng\xE0y");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "th");
        \u0275\u0275text(43, "Tr\u1EA1ng th\xE1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "th");
        \u0275\u0275text(45, "Thao t\xE1c");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(46, "tbody");
        \u0275\u0275template(47, ReviewManagementComponent_Conditional_47_Template, 3, 0, "tr")(48, ReviewManagementComponent_Conditional_48_Template, 6, 0)(49, ReviewManagementComponent_Conditional_49_Template, 2, 0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(50, ReviewManagementComponent_Conditional_50_Template, 9, 4, "div", 17)(51, ReviewManagementComponent_Conditional_51_Template, 19, 4, "div", 18);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
        \u0275\u0275advance(7);
        \u0275\u0275twoWayProperty("ngModel", ctx.filterRating);
        \u0275\u0275advance(17);
        \u0275\u0275textInterpolate1(" ", ctx.pendingCount(), " ch\u1EDD duy\u1EC7t ");
        \u0275\u0275advance(20);
        \u0275\u0275conditional(47, ctx.loading() ? 47 : ctx.reviews().length === 0 ? 48 : 49);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(50, ctx.totalPages() > 1 ? 50 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(51, ctx.showReplyModal ? 51 : -1);
      }
    }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n  gap: 16px;\n}\n.filters[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  padding: 10px 16px;\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  background: white;\n  font-size: 14px;\n}\n.toolbar-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.stat-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.stat-chip[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.stat-chip.pending[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #ea580c;\n}\n.table-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n}\n.data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border-color);\n  vertical-align: top;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  font-weight: 600;\n  font-size: 12px;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.product-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 13px;\n}\n.user-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.user-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 13px;\n}\n.user-email[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-secondary);\n}\n.rating-display[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.stars[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-size: 14px;\n}\n.rating-num[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-secondary);\n  font-weight: 500;\n}\n.review-content[_ngcontent-%COMP%] {\n  max-width: 300px;\n}\n.review-content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  margin-bottom: 4px;\n}\n.review-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-secondary);\n  margin: 0;\n  line-height: 1.5;\n}\n.admin-response-preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin-top: 8px;\n  padding: 8px;\n  background: #f0f9ff;\n  border-radius: 6px;\n  font-size: 12px;\n  color: var(--primary);\n}\n.admin-response-preview[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 14px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.status-badge[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n  display: inline-block;\n}\n.status-badge.approved[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.status-badge.pending[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #ea580c;\n}\n.verified-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-top: 4px;\n  font-size: 11px;\n  color: var(--primary);\n  font-weight: 600;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.action-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.action-btn.approve[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.action-btn.reject[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #ea580c;\n}\n.action-btn.reply[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: var(--primary);\n}\n.action-btn.delete[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: var(--danger);\n}\n.loading-cell[_ngcontent-%COMP%], .empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px !important;\n  color: var(--text-secondary);\n}\n.empty-cell[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n  color: var(--text-light);\n}\n.empty-cell[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  margin-top: 24px;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n.modal[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  width: 100%;\n  max-width: 560px;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border-color);\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin: 0;\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-secondary);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.review-summary[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border-radius: 10px;\n  padding: 16px;\n  margin-bottom: 20px;\n}\n.review-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-secondary);\n  margin: 8px 0 0;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 20px 24px;\n  border-top: 1px solid var(--border-color);\n}\n/*# sourceMappingURL=review-management.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReviewManagementComponent, { className: "ReviewManagementComponent", filePath: "src\\app\\features\\admin\\review-management\\review-management.component.ts", lineNumber: 355 });
})();
export {
  ReviewManagementComponent
};
//# sourceMappingURL=chunk-TMIGBWYT.js.map
