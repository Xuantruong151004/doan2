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
  AuthService
} from "./chunk-CYCM4AK6.js";
import {
  Router,
  RouterLink
} from "./chunk-P4B6ZKFU.js";
import "./chunk-BMKVMGER.js";
import {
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

// src/app/features/auth/login/login.component.ts
function LoginComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
var LoginComponent = class _LoginComponent {
  constructor(authService, router) {
    this.authService = authService;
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
    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(["/"]);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || "\u0110\u0103ng nh\u1EADp th\u1EA5t b\u1EA1i";
      }
    });
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(t) {
      return new (t || _LoginComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 22, vars: 5, consts: [[1, "auth-page"], [1, "auth-card"], [1, "subtitle"], [3, "ngSubmit"], [1, "form-group"], [1, "form-label"], ["type", "email", "name", "email", "required", "", "placeholder", "your@email.com", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "password", "required", "", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "error-message"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 3, "disabled"], [1, "auth-link"], ["routerLink", "/register"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1");
        \u0275\u0275text(3, "\u0110\u0103ng nh\u1EADp");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 2);
        \u0275\u0275text(5, "Ch\xE0o m\u1EEBng b\u1EA1n quay tr\u1EDF l\u1EA1i!");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "form", 3);
        \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_6_listener() {
          return ctx.login();
        });
        \u0275\u0275elementStart(7, "div", 4)(8, "label", 5);
        \u0275\u0275text(9, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "input", 6);
        \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_10_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 4)(12, "label", 5);
        \u0275\u0275text(13, "M\u1EADt kh\u1EA9u");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "input", 7);
        \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(15, LoginComponent_Conditional_15_Template, 2, 1, "div", 8);
        \u0275\u0275elementStart(16, "button", 9);
        \u0275\u0275text(17);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "p", 10);
        \u0275\u0275text(19, " Ch\u01B0a c\xF3 t\xE0i kho\u1EA3n? ");
        \u0275\u0275elementStart(20, "a", 11);
        \u0275\u0275text(21, "\u0110\u0103ng k\xFD ngay");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275twoWayProperty("ngModel", ctx.email);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.password);
        \u0275\u0275advance();
        \u0275\u0275conditional(15, ctx.error ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.loading ? "\u0110ang \u0111\u0103ng nh\u1EADp..." : "\u0110\u0103ng nh\u1EADp", " ");
      }
    }, dependencies: [RouterLink, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ["\n\n.auth-page[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: calc(100vh - 200px);\n  padding: 40px 20px;\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: white;\n  padding: 40px;\n  border-radius: var(--border-radius);\n  box-shadow: var(--shadow-lg);\n  width: 100%;\n  max-width: 420px;\n}\n.auth-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  margin-bottom: 8px;\n}\n.subtitle[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-bottom: 30px;\n}\n.auth-card[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 10px;\n}\n.error-message[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n  padding: 12px;\n  border-radius: var(--border-radius-sm);\n  margin-bottom: 16px;\n}\n.auth-link[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 24px;\n  color: var(--text-secondary);\n}\n/*# sourceMappingURL=login.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src\\app\\features\\auth\\login\\login.component.ts", lineNumber: 95 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-T3UTXNLI.js.map
