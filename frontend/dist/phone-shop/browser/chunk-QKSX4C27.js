import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-PRADD63G.js";
import {
  Router
} from "./chunk-P4B6ZKFU.js";
import {
  environment
} from "./chunk-BMKVMGER.js";
import {
  HttpClient,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UKAQQTWP.js";
import "./chunk-GLLL6ZVE.js";

// src/app/features/admin/admin-login/admin-login.component.ts
function AdminLoginComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
var AdminLoginComponent = class _AdminLoginComponent {
  constructor(http, router) {
    this.http = http;
    this.router = router;
    this.email = "";
    this.password = "";
    this.loading = false;
    this.error = "";
  }
  login() {
    if (!this.email || !this.password) {
      this.error = "Vui l\xF2ng nh\u1EADp email v\xE0 m\u1EADt kh\u1EA9u";
      return;
    }
    this.loading = true;
    this.error = "";
    this.http.post(`${environment.apiUrl}/auth/admin/login`, {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (response) => {
        localStorage.setItem("adminToken", response.accessToken);
        localStorage.setItem("adminUser", JSON.stringify(response.admin));
        this.router.navigate(["/admin/dashboard"]);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || "\u0110\u0103ng nh\u1EADp th\u1EA5t b\u1EA1i";
      }
    });
  }
  static {
    this.\u0275fac = function AdminLoginComponent_Factory(t) {
      return new (t || _AdminLoginComponent)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLoginComponent, selectors: [["app-admin-login"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 21, vars: 5, consts: [[1, "admin-login-page"], [1, "login-card"], [1, "login-header"], [1, "logo"], [3, "ngSubmit"], [1, "form-group"], [1, "form-label"], ["type", "email", "name", "email", "required", "", "placeholder", "admin@phoneshop.com", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "password", "required", "", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "error-message"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 3, "disabled"]], template: function AdminLoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "\u{1F4F1}");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1");
        \u0275\u0275text(6, "Admin Portal");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p");
        \u0275\u0275text(8, "\u0110\u0103ng nh\u1EADp \u0111\u1EC3 qu\u1EA3n l\xFD h\u1EC7 th\u1ED1ng");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "form", 4);
        \u0275\u0275listener("ngSubmit", function AdminLoginComponent_Template_form_ngSubmit_9_listener() {
          return ctx.login();
        });
        \u0275\u0275elementStart(10, "div", 5)(11, "label", 6);
        \u0275\u0275text(12, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "input", 7);
        \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_input_ngModelChange_13_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "div", 5)(15, "label", 6);
        \u0275\u0275text(16, "M\u1EADt kh\u1EA9u");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "input", 8);
        \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_input_ngModelChange_17_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(18, AdminLoginComponent_Conditional_18_Template, 2, 1, "div", 9);
        \u0275\u0275elementStart(19, "button", 10);
        \u0275\u0275text(20);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275twoWayProperty("ngModel", ctx.email);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.password);
        \u0275\u0275advance();
        \u0275\u0275conditional(18, ctx.error ? 18 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.loading ? "\u0110ang \u0111\u0103ng nh\u1EADp..." : "\u0110\u0103ng nh\u1EADp", " ");
      }
    }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ["\n\n.admin-login-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #1e3a8a 0%,\n      #3b82f6 100%);\n  padding: 20px;\n}\n.login-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 48px;\n  width: 100%;\n  max-width: 420px;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);\n}\n.login-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 32px;\n}\n.logo[_ngcontent-%COMP%] {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 16px;\n}\n.login-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  margin-bottom: 8px;\n}\n.login-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.btn[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.error-message[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n  padding: 12px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  text-align: center;\n}\n/*# sourceMappingURL=admin-login.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLoginComponent, { className: "AdminLoginComponent", filePath: "src\\app\\features\\admin\\admin-login\\admin-login.component.ts", lineNumber: 104 });
})();
export {
  AdminLoginComponent
};
//# sourceMappingURL=chunk-QKSX4C27.js.map
