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

// src/app/features/auth/register/register.component.ts
function RegisterComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
var RegisterComponent = class _RegisterComponent {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
    this.fullName = "";
    this.email = "";
    this.phone = "";
    this.password = "";
    this.loading = false;
    this.error = "";
  }
  register() {
    this.fullName = this.fullName?.trim() || "";
    this.email = this.email?.trim() || "";
    this.password = this.password?.trim() || "";
    if (!this.fullName || !this.email || !this.password) {
      this.error = "Vui l\xF2ng \u0111i\u1EC1n \u0111\u1EA7y \u0111\u1EE7 th\xF4ng tin";
      return;
    }
    if (this.password.length < 6) {
      this.error = "M\u1EADt kh\u1EA9u ph\u1EA3i c\xF3 \xEDt nh\u1EA5t 6 k\xFD t\u1EF1";
      return;
    }
    this.loading = true;
    this.error = "";
    this.authService.register({
      email: this.email,
      password: this.password,
      fullName: this.fullName,
      phone: this.phone
    }).subscribe({
      next: () => {
        this.router.navigate(["/"]);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || "\u0110\u0103ng k\xFD th\u1EA5t b\u1EA1i";
      }
    });
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(t) {
      return new (t || _RegisterComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 30, vars: 7, consts: [[1, "auth-page"], [1, "auth-card"], [1, "subtitle"], [3, "ngSubmit"], [1, "form-group"], [1, "form-label"], ["type", "text", "name", "fullName", "required", "", "placeholder", "Nguy\u1EC5n V\u0103n A", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "email", "required", "", "placeholder", "your@email.com", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "tel", "name", "phone", "placeholder", "0901234567", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "password", "required", "", "placeholder", "T\u1ED1i thi\u1EC3u 6 k\xFD t\u1EF1", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "error-message"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 3, "disabled"], [1, "auth-link"], ["routerLink", "/login"]], template: function RegisterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1");
        \u0275\u0275text(3, "\u0110\u0103ng k\xFD");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 2);
        \u0275\u0275text(5, "T\u1EA1o t\xE0i kho\u1EA3n \u0111\u1EC3 mua s\u1EAFm");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "form", 3);
        \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_6_listener() {
          return ctx.register();
        });
        \u0275\u0275elementStart(7, "div", 4)(8, "label", 5);
        \u0275\u0275text(9, "H\u1ECD t\xEAn");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "input", 6);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_10_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.fullName, $event) || (ctx.fullName = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 4)(12, "label", 5);
        \u0275\u0275text(13, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "input", 7);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 4)(16, "label", 5);
        \u0275\u0275text(17, "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "input", 8);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_18_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.phone, $event) || (ctx.phone = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "div", 4)(20, "label", 5);
        \u0275\u0275text(21, "M\u1EADt kh\u1EA9u");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "input", 9);
        \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_22_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(23, RegisterComponent_Conditional_23_Template, 2, 1, "div", 10);
        \u0275\u0275elementStart(24, "button", 11);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "p", 12);
        \u0275\u0275text(27, " \u0110\xE3 c\xF3 t\xE0i kho\u1EA3n? ");
        \u0275\u0275elementStart(28, "a", 13);
        \u0275\u0275text(29, "\u0110\u0103ng nh\u1EADp");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275twoWayProperty("ngModel", ctx.fullName);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.email);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.phone);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.password);
        \u0275\u0275advance();
        \u0275\u0275conditional(23, ctx.error ? 23 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.loading ? "\u0110ang x\u1EED l\xFD..." : "\u0110\u0103ng k\xFD", " ");
      }
    }, dependencies: [RouterLink, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ["\n\n.auth-page[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: calc(100vh - 200px);\n  padding: 40px 20px;\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: white;\n  padding: 40px;\n  border-radius: var(--border-radius);\n  box-shadow: var(--shadow-lg);\n  width: 100%;\n  max-width: 420px;\n}\n.auth-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  margin-bottom: 8px;\n}\n.subtitle[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-bottom: 30px;\n}\n.auth-card[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 10px;\n}\n.error-message[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--danger);\n  padding: 12px;\n  border-radius: var(--border-radius-sm);\n  margin-bottom: 16px;\n}\n.auth-link[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 24px;\n  color: var(--text-secondary);\n}\n/*# sourceMappingURL=register.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src\\app\\features\\auth\\register\\register.component.ts", lineNumber: 103 });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-R7UOMCGC.js.map
