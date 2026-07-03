import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-P4B6ZKFU.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-UKAQQTWP.js";
import "./chunk-GLLL6ZVE.js";

// src/app/features/admin/admin-layout/admin-layout.component.ts
var AdminLayoutComponent = class _AdminLayoutComponent {
  getPageTitle() {
    const path = window.location.pathname;
    if (path.includes("products"))
      return "Qu\u1EA3n l\xFD s\u1EA3n ph\u1EA9m";
    if (path.includes("orders"))
      return "Qu\u1EA3n l\xFD \u0111\u01A1n h\xE0ng";
    if (path.includes("customers"))
      return "Qu\u1EA3n l\xFD kh\xE1ch h\xE0ng";
    if (path.includes("vouchers"))
      return "Qu\u1EA3n l\xFD voucher";
    if (path.includes("reviews"))
      return "Qu\u1EA3n l\xFD \u0111\xE1nh gi\xE1";
    if (path.includes("admins"))
      return "Qu\u1EA3n l\xFD Admin & Ph\xE2n quy\u1EC1n";
    return "Dashboard";
  }
  getAdminName() {
    const admin = localStorage.getItem("adminUser");
    if (admin) {
      try {
        return JSON.parse(admin).fullName || "Admin";
      } catch {
        return "Admin";
      }
    }
    return "Admin";
  }
  getAdminInitials() {
    const name = this.getAdminName();
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
  }
  logout() {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    window.location.href = "/admin/login";
  }
  static {
    this.\u0275fac = function AdminLayoutComponent_Factory(t) {
      return new (t || _AdminLayoutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLayoutComponent, selectors: [["app-admin-layout"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 77, vars: 3, consts: [[1, "admin-layout"], [1, "admin-sidebar"], [1, "sidebar-header"], [1, "logo"], [1, "title"], [1, "sidebar-nav"], [1, "nav-group"], [1, "nav-group-label"], ["routerLink", "/admin/dashboard", "routerLinkActive", "active", 1, "nav-item"], [1, "material-icons"], ["routerLink", "/admin/products", "routerLinkActive", "active", 1, "nav-item"], ["routerLink", "/admin/orders", "routerLinkActive", "active", 1, "nav-item"], ["routerLink", "/admin/customers", "routerLinkActive", "active", 1, "nav-item"], ["routerLink", "/admin/vouchers", "routerLinkActive", "active", 1, "nav-item"], ["routerLink", "/admin/reviews", "routerLinkActive", "active", 1, "nav-item"], ["routerLink", "/admin/admins", "routerLinkActive", "active", 1, "nav-item"], [1, "sidebar-footer"], [1, "admin-profile"], [1, "admin-avatar"], [1, "admin-info"], [1, "admin-fullname"], [1, "admin-role"], [1, "nav-item", "logout-btn", 3, "click"], [1, "admin-main"], [1, "admin-header"], [1, "header-actions"], ["routerLink", "/", "target", "_blank", 1, "header-link"], [1, "admin-content"]], template: function AdminLayoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "aside", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "\u{1F4F1}");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span", 4);
        \u0275\u0275text(6, "PhoneShop");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "nav", 5)(8, "div", 6)(9, "span", 7);
        \u0275\u0275text(10, "T\u1ED5ng quan");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "a", 8)(12, "span", 9);
        \u0275\u0275text(13, "dashboard");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "span");
        \u0275\u0275text(15, "Dashboard");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "div", 6)(17, "span", 7);
        \u0275\u0275text(18, "Qu\u1EA3n l\xFD");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "a", 10)(20, "span", 9);
        \u0275\u0275text(21, "inventory_2");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "span");
        \u0275\u0275text(23, "S\u1EA3n ph\u1EA9m");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "a", 11)(25, "span", 9);
        \u0275\u0275text(26, "shopping_cart");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "span");
        \u0275\u0275text(28, "\u0110\u01A1n h\xE0ng");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "a", 12)(30, "span", 9);
        \u0275\u0275text(31, "people");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "span");
        \u0275\u0275text(33, "Kh\xE1ch h\xE0ng");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(34, "a", 13)(35, "span", 9);
        \u0275\u0275text(36, "local_offer");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "span");
        \u0275\u0275text(38, "Voucher");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(39, "a", 14)(40, "span", 9);
        \u0275\u0275text(41, "rate_review");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "span");
        \u0275\u0275text(43, "\u0110\xE1nh gi\xE1");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(44, "div", 6)(45, "span", 7);
        \u0275\u0275text(46, "H\u1EC7 th\u1ED1ng");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "a", 15)(48, "span", 9);
        \u0275\u0275text(49, "admin_panel_settings");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "span");
        \u0275\u0275text(51, "Admin & Role");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(52, "div", 16)(53, "div", 17)(54, "div", 18);
        \u0275\u0275text(55);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "div", 19)(57, "span", 20);
        \u0275\u0275text(58);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "span", 21);
        \u0275\u0275text(60, "Qu\u1EA3n tr\u1ECB vi\xEAn");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(61, "button", 22);
        \u0275\u0275listener("click", function AdminLayoutComponent_Template_button_click_61_listener() {
          return ctx.logout();
        });
        \u0275\u0275elementStart(62, "span", 9);
        \u0275\u0275text(63, "logout");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(64, "span");
        \u0275\u0275text(65, "\u0110\u0103ng xu\u1EA5t");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(66, "main", 23)(67, "header", 24)(68, "h1");
        \u0275\u0275text(69);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(70, "div", 25)(71, "a", 26)(72, "span", 9);
        \u0275\u0275text(73, "open_in_new");
        \u0275\u0275elementEnd();
        \u0275\u0275text(74, " Xem trang ch\u1EE7 ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(75, "div", 27);
        \u0275\u0275element(76, "router-outlet");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(55);
        \u0275\u0275textInterpolate(ctx.getAdminInitials());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.getAdminName());
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.getPageTitle());
      }
    }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive], styles: ["\n\n.admin-layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  background: #f1f5f9;\n}\n.admin-sidebar[_ngcontent-%COMP%] {\n  width: 260px;\n  background: #0f172a;\n  color: white;\n  display: flex;\n  flex-direction: column;\n  position: fixed;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  overflow-y: auto;\n}\n.sidebar-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 24px 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.logo[_ngcontent-%COMP%] {\n  font-size: 28px;\n}\n.title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n}\n.sidebar-nav[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 16px 12px;\n  overflow-y: auto;\n}\n.nav-group[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.nav-group-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 1.5px;\n  color: rgba(255, 255, 255, 0.35);\n  padding: 0 12px;\n  margin-bottom: 6px;\n}\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 11px 12px;\n  color: rgba(255, 255, 255, 0.65);\n  text-decoration: none;\n  border-radius: 8px;\n  margin-bottom: 2px;\n  transition: all 0.2s;\n  border: none;\n  background: none;\n  width: 100%;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 500;\n}\n.nav-item[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.nav-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: white;\n}\n.nav-item.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #1d4ed8);\n  color: white;\n  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.35);\n}\n.sidebar-footer[_ngcontent-%COMP%] {\n  padding: 16px 12px;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n}\n.admin-profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  margin-bottom: 8px;\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 10px;\n}\n.admin-avatar[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #1d4ed8);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.admin-fullname[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 600;\n  color: white;\n}\n.admin-role[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.45);\n}\n.logout-btn[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.5);\n}\n.logout-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.15);\n  color: #f87171;\n}\n.admin-main[_ngcontent-%COMP%] {\n  flex: 1;\n  margin-left: 260px;\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}\n.admin-header[_ngcontent-%COMP%] {\n  background: white;\n  padding: 18px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n  position: sticky;\n  top: 0;\n  z-index: 100;\n}\n.admin-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n}\n.header-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  color: var(--primary);\n  font-weight: 500;\n}\n.header-link[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.admin-content[_ngcontent-%COMP%] {\n  padding: 32px;\n  flex: 1;\n}\n/*# sourceMappingURL=admin-layout.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLayoutComponent, { className: "AdminLayoutComponent", filePath: "src\\app\\features\\admin\\admin-layout\\admin-layout.component.ts", lineNumber: 270 });
})();
export {
  AdminLayoutComponent
};
//# sourceMappingURL=chunk-PX7TVC4U.js.map
