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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UKAQQTWP.js";
import "./chunk-GLLL6ZVE.js";

// src/app/features/admin/admin-management/admin-management.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdminManagementComponent_Conditional_10_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 10);
    \u0275\u0275text(2, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd()();
  }
}
function AdminManagementComponent_Conditional_10_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 11)(2, "span", 3);
    \u0275\u0275text(3, "manage_accounts");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Ch\u01B0a c\xF3 t\xE0i kho\u1EA3n admin");
    \u0275\u0275elementEnd()()();
  }
}
function AdminManagementComponent_Conditional_10_Conditional_29_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "div", 12)(5, "div", 13);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td")(12, "span", 14);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td")(15, "span", 15);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td")(20, "div", 16)(21, "button", 17);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_10_Conditional_29_For_1_Template_button_click_21_listener() {
      const admin_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openEditAdminModal(admin_r4));
    });
    \u0275\u0275elementStart(22, "span", 3);
    \u0275\u0275text(23, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "button", 18);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_10_Conditional_29_For_1_Template_button_click_24_listener() {
      const admin_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.deleteAdmin(admin_r4.id));
    });
    \u0275\u0275elementStart(25, "span", 3);
    \u0275\u0275text(26, "delete");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const admin_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", admin_r4.id, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getInitials(admin_r4.fullName));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(admin_r4.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(admin_r4.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((admin_r4.role == null ? null : admin_r4.role.name) || "Admin");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", admin_r4.isActive)("inactive", !admin_r4.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", admin_r4.isActive ? "Ho\u1EA1t \u0111\u1ED9ng" : "B\u1ECB kh\xF3a", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(admin_r4.lastLoginAt ? ctx_r1.formatDate(admin_r4.lastLoginAt) : "Ch\u01B0a \u0111\u0103ng nh\u1EADp");
  }
}
function AdminManagementComponent_Conditional_10_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AdminManagementComponent_Conditional_10_Conditional_29_For_1_Template, 27, 11, "tr", null, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.admins());
  }
}
function AdminManagementComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 6)(2, "h3");
    \u0275\u0275text(3, "Danh s\xE1ch t\xE0i kho\u1EA3n Admin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 7);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_10_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddAdminModal());
    });
    \u0275\u0275elementStart(5, "span", 3);
    \u0275\u0275text(6, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Th\xEAm Admin ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 8)(9, "table", 9)(10, "thead")(11, "tr")(12, "th");
    \u0275\u0275text(13, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "H\u1ECD t\xEAn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Vai tr\xF2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th");
    \u0275\u0275text(21, "Tr\u1EA1ng th\xE1i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th");
    \u0275\u0275text(23, "\u0110\u0103ng nh\u1EADp cu\u1ED1i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th");
    \u0275\u0275text(25, "Thao t\xE1c");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "tbody");
    \u0275\u0275template(27, AdminManagementComponent_Conditional_10_Conditional_27_Template, 3, 0, "tr")(28, AdminManagementComponent_Conditional_10_Conditional_28_Template, 6, 0)(29, AdminManagementComponent_Conditional_10_Conditional_29_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(27);
    \u0275\u0275conditional(27, ctx_r1.loadingAdmins() ? 27 : ctx_r1.admins().length === 0 ? 28 : 29);
  }
}
function AdminManagementComponent_Conditional_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1, "\u0110ang t\u1EA3i...");
    \u0275\u0275elementEnd();
  }
}
function AdminManagementComponent_Conditional_11_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "span", 3);
    \u0275\u0275text(2, "security");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Ch\u01B0a c\xF3 vai tr\xF2 n\xE0o");
    \u0275\u0275elementEnd()();
  }
}
function AdminManagementComponent_Conditional_11_Conditional_11_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "div", 24)(3, "span", 3);
    \u0275\u0275text(4, "shield");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 25)(6, "h4");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 26)(11, "button", 27);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_11_Conditional_11_For_1_Template_button_click_11_listener() {
      const role_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openEditRoleModal(role_r7));
    });
    \u0275\u0275elementStart(12, "span", 3);
    \u0275\u0275text(13, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, " S\u1EEDa ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 28);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_11_Conditional_11_For_1_Template_button_click_15_listener() {
      const role_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.deleteRole(role_r7.id));
    });
    \u0275\u0275elementStart(16, "span", 3);
    \u0275\u0275text(17, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, " X\xF3a ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const role_r7 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(role_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(role_r7.description || "Kh\xF4ng c\xF3 m\xF4 t\u1EA3");
  }
}
function AdminManagementComponent_Conditional_11_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AdminManagementComponent_Conditional_11_Conditional_11_For_1_Template, 19, 2, "div", 22, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.roles());
  }
}
function AdminManagementComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 6)(2, "h3");
    \u0275\u0275text(3, "Danh s\xE1ch vai tr\xF2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 7);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_11_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddRoleModal());
    });
    \u0275\u0275elementStart(5, "span", 3);
    \u0275\u0275text(6, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Th\xEAm vai tr\xF2 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 19);
    \u0275\u0275template(9, AdminManagementComponent_Conditional_11_Conditional_9_Template, 2, 0, "div", 20)(10, AdminManagementComponent_Conditional_11_Conditional_10_Template, 5, 0)(11, AdminManagementComponent_Conditional_11_Conditional_11_Template, 2, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275conditional(9, ctx_r1.loadingRoles() ? 9 : ctx_r1.roles().length === 0 ? 10 : 11);
  }
}
function AdminManagementComponent_Conditional_12_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "label", 35);
    \u0275\u0275text(2, "M\u1EADt kh\u1EA9u *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function AdminManagementComponent_Conditional_12_Conditional_17_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editAdmin.password, $event) || (ctx_r1.editAdmin.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editAdmin.password);
  }
}
function AdminManagementComponent_Conditional_12_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r10 = ctx.$implicit;
    \u0275\u0275property("value", role_r10.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(role_r10.name);
  }
}
function AdminManagementComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_12_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAdminModal());
    });
    \u0275\u0275elementStart(1, "div", 30);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_12_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 31)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 32);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_12_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAdminModal());
    });
    \u0275\u0275elementStart(6, "span", 3);
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 33)(9, "div", 34)(10, "label", 35);
    \u0275\u0275text(11, "H\u1ECD v\xE0 t\xEAn *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 36);
    \u0275\u0275twoWayListener("ngModelChange", function AdminManagementComponent_Conditional_12_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editAdmin.fullName, $event) || (ctx_r1.editAdmin.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 34)(14, "label", 35);
    \u0275\u0275text(15, "Email *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 37);
    \u0275\u0275twoWayListener("ngModelChange", function AdminManagementComponent_Conditional_12_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editAdmin.email, $event) || (ctx_r1.editAdmin.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, AdminManagementComponent_Conditional_12_Conditional_17_Template, 4, 1, "div", 34);
    \u0275\u0275elementStart(18, "div", 34)(19, "label", 35);
    \u0275\u0275text(20, "Vai tr\xF2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "select", 38);
    \u0275\u0275twoWayListener("ngModelChange", function AdminManagementComponent_Conditional_12_Template_select_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editAdmin.roleId, $event) || (ctx_r1.editAdmin.roleId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(22, "option", 39);
    \u0275\u0275text(23, "Kh\xF4ng c\xF3 role");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(24, AdminManagementComponent_Conditional_12_For_25_Template, 2, 2, "option", 39, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 40)(27, "button", 41);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_12_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAdminModal());
    });
    \u0275\u0275text(28, "H\u1EE7y");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 42);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_12_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveAdmin());
    });
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.isEditAdminMode ? "S\u1EEDa Admin" : "Th\xEAm Admin m\u1EDBi");
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editAdmin.fullName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editAdmin.email);
    \u0275\u0275advance();
    \u0275\u0275conditional(17, !ctx_r1.isEditAdminMode ? 17 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editAdmin.roleId);
    \u0275\u0275advance();
    \u0275\u0275property("value", null);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.roles());
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "\u0110ang l\u01B0u..." : ctx_r1.isEditAdminMode ? "C\u1EADp nh\u1EADt" : "Th\xEAm Admin", " ");
  }
}
function AdminManagementComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_13_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRoleModal());
    });
    \u0275\u0275elementStart(1, "div", 30);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_13_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 31)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 32);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_13_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRoleModal());
    });
    \u0275\u0275elementStart(6, "span", 3);
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 33)(9, "div", 34)(10, "label", 35);
    \u0275\u0275text(11, "T\xEAn vai tr\xF2 *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function AdminManagementComponent_Conditional_13_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editRole.name, $event) || (ctx_r1.editRole.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 34)(14, "label", 35);
    \u0275\u0275text(15, "M\xF4 t\u1EA3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "textarea", 45);
    \u0275\u0275twoWayListener("ngModelChange", function AdminManagementComponent_Conditional_13_Template_textarea_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editRole.description, $event) || (ctx_r1.editRole.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 40)(18, "button", 41);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_13_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRoleModal());
    });
    \u0275\u0275text(19, "H\u1EE7y");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 42);
    \u0275\u0275listener("click", function AdminManagementComponent_Conditional_13_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveRole());
    });
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.isEditRoleMode ? "S\u1EEDa vai tr\xF2" : "Th\xEAm vai tr\xF2 m\u1EDBi");
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editRole.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editRole.description);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "\u0110ang l\u01B0u..." : ctx_r1.isEditRoleMode ? "C\u1EADp nh\u1EADt" : "Th\xEAm vai tr\xF2", " ");
  }
}
var AdminManagementComponent = class _AdminManagementComponent {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/admin`;
    this.admins = signal([]);
    this.roles = signal([]);
    this.loadingAdmins = signal(true);
    this.loadingRoles = signal(true);
    this.activeTab = "admins";
    this.showAdminModal = false;
    this.isEditAdminMode = false;
    this.editingAdminId = null;
    this.editAdmin = {};
    this.showRoleModal = false;
    this.isEditRoleMode = false;
    this.editingRoleId = null;
    this.editRole = {};
    this.saving = false;
  }
  ngOnInit() {
    this.loadAdmins();
    this.loadRoles();
  }
  loadAdmins() {
    this.loadingAdmins.set(true);
    this.http.get(`${this.apiUrl}/users`).subscribe({
      next: (data) => {
        this.admins.set(data);
        this.loadingAdmins.set(false);
      },
      error: () => this.loadingAdmins.set(false)
    });
  }
  loadRoles() {
    this.loadingRoles.set(true);
    this.http.get(`${this.apiUrl}/roles`).subscribe({
      next: (data) => {
        this.roles.set(data);
        this.loadingRoles.set(false);
      },
      error: () => this.loadingRoles.set(false)
    });
  }
  openAddAdminModal() {
    this.isEditAdminMode = false;
    this.editingAdminId = null;
    this.editAdmin = { fullName: "", email: "", password: "", roleId: null };
    this.showAdminModal = true;
  }
  openEditAdminModal(admin) {
    this.isEditAdminMode = true;
    this.editingAdminId = admin.id;
    this.editAdmin = { fullName: admin.fullName, email: admin.email, roleId: admin.roleId };
    this.showAdminModal = true;
  }
  closeAdminModal() {
    this.showAdminModal = false;
    this.editAdmin = {};
  }
  saveAdmin() {
    if (!this.editAdmin.fullName || !this.editAdmin.email) {
      alert("Vui l\xF2ng nh\u1EADp \u0111\u1EA7y \u0111\u1EE7 th\xF4ng tin");
      return;
    }
    this.saving = true;
    const req = this.isEditAdminMode ? this.http.patch(`${this.apiUrl}/users/${this.editingAdminId}`, this.editAdmin) : this.http.post(`${this.apiUrl}/users`, this.editAdmin);
    req.subscribe({
      next: () => {
        this.saving = false;
        this.closeAdminModal();
        this.loadAdmins();
        alert(this.isEditAdminMode ? "C\u1EADp nh\u1EADt th\xE0nh c\xF4ng!" : "Th\xEAm admin th\xE0nh c\xF4ng!");
      },
      error: () => {
        this.saving = false;
        alert("\u0110\xE3 c\xF3 l\u1ED7i x\u1EA3y ra");
      }
    });
  }
  deleteAdmin(id) {
    if (confirm("X\xF3a t\xE0i kho\u1EA3n admin n\xE0y?")) {
      this.http.delete(`${this.apiUrl}/users/${id}`).subscribe({
        next: () => this.loadAdmins(),
        error: () => alert("Kh\xF4ng th\u1EC3 x\xF3a")
      });
    }
  }
  openAddRoleModal() {
    this.isEditRoleMode = false;
    this.editingRoleId = null;
    this.editRole = { name: "", description: "" };
    this.showRoleModal = true;
  }
  openEditRoleModal(role) {
    this.isEditRoleMode = true;
    this.editingRoleId = role.id;
    this.editRole = { name: role.name, description: role.description };
    this.showRoleModal = true;
  }
  closeRoleModal() {
    this.showRoleModal = false;
    this.editRole = {};
  }
  saveRole() {
    if (!this.editRole.name) {
      alert("Vui l\xF2ng nh\u1EADp t\xEAn vai tr\xF2");
      return;
    }
    this.saving = true;
    const req = this.isEditRoleMode ? this.http.patch(`${this.apiUrl}/roles/${this.editingRoleId}`, this.editRole) : this.http.post(`${this.apiUrl}/roles`, this.editRole);
    req.subscribe({
      next: () => {
        this.saving = false;
        this.closeRoleModal();
        this.loadRoles();
        alert(this.isEditRoleMode ? "C\u1EADp nh\u1EADt th\xE0nh c\xF4ng!" : "Th\xEAm vai tr\xF2 th\xE0nh c\xF4ng!");
      },
      error: () => {
        this.saving = false;
        alert("\u0110\xE3 c\xF3 l\u1ED7i x\u1EA3y ra");
      }
    });
  }
  deleteRole(id) {
    if (confirm("X\xF3a vai tr\xF2 n\xE0y?")) {
      this.http.delete(`${this.apiUrl}/roles/${id}`).subscribe({
        next: () => this.loadRoles(),
        error: () => alert("Kh\xF4ng th\u1EC3 x\xF3a vai tr\xF2")
      });
    }
  }
  getInitials(name) {
    return (name || "A").split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("vi-VN");
  }
  static {
    this.\u0275fac = function AdminManagementComponent_Factory(t) {
      return new (t || _AdminManagementComponent)(\u0275\u0275directiveInject(HttpClient));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminManagementComponent, selectors: [["app-admin-management"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 8, consts: [[1, "admin-management"], [1, "tabs"], [3, "click"], [1, "material-icons"], [1, "tab-panel"], [1, "modal-overlay"], [1, "panel-header"], [1, "btn", "btn-primary", 3, "click"], [1, "table-container"], [1, "data-table"], ["colspan", "7", 1, "loading-cell"], ["colspan", "7", 1, "empty-cell"], [1, "admin-name-cell"], [1, "avatar-sm"], [1, "role-badge"], [1, "status-badge"], [1, "actions"], ["title", "S\u1EEDa", 1, "action-btn", "edit", 3, "click"], ["title", "X\xF3a", 1, "action-btn", "delete", 3, "click"], [1, "roles-grid"], [1, "loading-state"], [1, "empty-state"], [1, "role-card"], [1, "role-header"], [1, "role-icon"], [1, "role-info"], [1, "role-actions"], [1, "btn", "btn-secondary", "btn-sm", 3, "click"], [1, "btn", "btn-danger", "btn-sm", 3, "click"], [1, "modal-overlay", 3, "click"], [1, "modal", 3, "click"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "form-group"], [1, "form-label"], ["type", "text", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "email", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-control", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "modal-footer"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", "btn-primary", 3, "click", "disabled"], ["type", "password", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "VD: Editor, Viewer", 1, "form-control", 3, "ngModelChange", "ngModel"], ["rows", "3", 1, "form-control", 3, "ngModelChange", "ngModel"]], template: function AdminManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
        \u0275\u0275listener("click", function AdminManagementComponent_Template_button_click_2_listener() {
          return ctx.activeTab = "admins";
        });
        \u0275\u0275elementStart(3, "span", 3);
        \u0275\u0275text(4, "manage_accounts");
        \u0275\u0275elementEnd();
        \u0275\u0275text(5, " T\xE0i kho\u1EA3n Admin ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "button", 2);
        \u0275\u0275listener("click", function AdminManagementComponent_Template_button_click_6_listener() {
          return ctx.activeTab = "roles";
        });
        \u0275\u0275elementStart(7, "span", 3);
        \u0275\u0275text(8, "security");
        \u0275\u0275elementEnd();
        \u0275\u0275text(9, " Vai tr\xF2 (Role) ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, AdminManagementComponent_Conditional_10_Template, 30, 1, "div", 4)(11, AdminManagementComponent_Conditional_11_Template, 12, 1, "div", 4)(12, AdminManagementComponent_Conditional_12_Template, 31, 8, "div", 5)(13, AdminManagementComponent_Conditional_13_Template, 22, 5, "div", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275classProp("active", ctx.activeTab === "admins");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.activeTab === "roles");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(10, ctx.activeTab === "admins" ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(11, ctx.activeTab === "roles" ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(12, ctx.showAdminModal ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(13, ctx.showRoleModal ? 13 : -1);
      }
    }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  background: white;\n  padding: 6px;\n  border-radius: 12px;\n  margin-bottom: 28px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);\n  width: fit-content;\n}\n.tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  border: none;\n  background: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-secondary);\n  transition: all 0.2s;\n}\n.tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.3);\n}\n.tab-panel[_ngcontent-%COMP%] {\n}\n.panel-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.panel-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  margin: 0;\n}\n.table-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n}\n.data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border-color);\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  font-weight: 600;\n  font-size: 12px;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n}\n.data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.admin-name-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.avatar-sm[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #3b82f6,\n      #1d4ed8);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.role-badge[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: var(--primary);\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.status-badge[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.status-badge.inactive[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: var(--danger);\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.action-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.action-btn.edit[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: var(--primary);\n}\n.action-btn.delete[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: var(--danger);\n}\n.loading-cell[_ngcontent-%COMP%], .empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px !important;\n  color: var(--text-secondary);\n}\n.empty-cell[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n  color: var(--text-light);\n}\n.empty-cell[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.roles-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 20px;\n}\n.role-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n}\n.role-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  margin-bottom: 20px;\n}\n.role-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #4f46e5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  flex-shrink: 0;\n}\n.role-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  margin: 0 0 6px;\n}\n.role-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-secondary);\n  margin: 0;\n}\n.role-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.loading-state[_ngcontent-%COMP%], .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px;\n  color: var(--text-secondary);\n}\n.empty-state[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n.modal[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  width: 100%;\n  max-width: 480px;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border-color);\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin: 0;\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-secondary);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 20px 24px;\n  border-top: 1px solid var(--border-color);\n}\n.btn-danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: white;\n  border: none;\n}\n/*# sourceMappingURL=admin-management.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminManagementComponent, { className: "AdminManagementComponent", filePath: "src\\app\\features\\admin\\admin-management\\admin-management.component.ts", lineNumber: 374 });
})();
export {
  AdminManagementComponent
};
//# sourceMappingURL=chunk-4KOMFNKU.js.map
