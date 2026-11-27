import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-QYTADRAC.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  bootstrapApplication,
  provideRouter
} from "./chunk-SJF7CHL2.js";
import {
  AuthService
} from "./chunk-3HJN5VGT.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  EventEmitter,
  HostListener,
  Input,
  NgForOf,
  NgIf,
  Output,
  __spreadProps,
  __spreadValues,
  catchError,
  finalize,
  inject,
  provideHttpClient,
  setClassMetadata,
  throwError,
  timeout,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-LRN5U7XE.js";

// src/app/pages/login/login.component.ts
function LoginComponent_div_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275element(1, "img", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const image_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", image_r1);
  }
}
function LoginComponent_button_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function LoginComponent_button_60_Template_button_click_0_listener() {
      const i_r3 = \u0275\u0275restoreView(_r2).index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.goToSlide(i_r3));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r3 = ctx.index;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r3.currentSlide === i_r3);
    \u0275\u0275attribute("aria-label", "Slide " + (i_r3 + 1));
  }
}
function LoginComponent_div_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 49);
    \u0275\u0275element(2, "path", 50)(3, "polyline", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.successMessage);
  }
}
function LoginComponent_div_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 49);
    \u0275\u0275element(2, "circle", 53)(3, "line", 54)(4, "line", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.errorMessage);
  }
}
function LoginComponent__svg_svg_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 56);
    \u0275\u0275element(1, "path", 57)(2, "circle", 58);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent__svg_svg_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 56);
    \u0275\u0275element(1, "path", 59)(2, "path", 60)(3, "path", 61);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_113_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 49);
    \u0275\u0275element(2, "circle", 53)(3, "line", 54)(4, "line", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.signupError);
  }
}
function LoginComponent_div_113_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 49);
    \u0275\u0275element(2, "path", 50)(3, "polyline", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.signupMessage);
  }
}
function LoginComponent_div_113_ng_container_8__svg_svg_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 78)(2, "circle", 58);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_113_ng_container_8__svg_svg_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 59)(2, "path", 60)(3, "path", 61);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_113_ng_container_8__svg_svg_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 78)(2, "circle", 58);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_113_ng_container_8__svg_svg_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 59)(2, "path", 60)(3, "path", 61);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_113_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "label");
    \u0275\u0275text(2, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 67);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_113_ng_container_8_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.signupData.fullName, $event) || (ctx_r3.signupData.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label");
    \u0275\u0275text(5, "Username");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 68);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_113_ng_container_8_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.signupData.username, $event) || (ctx_r3.signupData.username = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label");
    \u0275\u0275text(8, "Email (Gmail)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 69);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_113_ng_container_8_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.signupData.email, $event) || (ctx_r3.signupData.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "label");
    \u0275\u0275text(11, "Mobile Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 70);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_113_ng_container_8_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.signupData.mobile, $event) || (ctx_r3.signupData.mobile = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "label");
    \u0275\u0275text(14, "Create Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 71)(16, "input", 72);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_113_ng_container_8_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.signupData.createPassword, $event) || (ctx_r3.signupData.createPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 73);
    \u0275\u0275listener("click", function LoginComponent_div_113_ng_container_8_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.showCreatePassword = !ctx_r3.showCreatePassword);
    });
    \u0275\u0275template(18, LoginComponent_div_113_ng_container_8__svg_svg_18_Template, 3, 0, "svg", 74)(19, LoginComponent_div_113_ng_container_8__svg_svg_19_Template, 4, 0, "svg", 74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "label");
    \u0275\u0275text(21, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 71)(23, "input", 75);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_113_ng_container_8_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.signupData.confirmPassword, $event) || (ctx_r3.signupData.confirmPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 73);
    \u0275\u0275listener("click", function LoginComponent_div_113_ng_container_8_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.showConfirmPassword = !ctx_r3.showConfirmPassword);
    });
    \u0275\u0275template(25, LoginComponent_div_113_ng_container_8__svg_svg_25_Template, 3, 0, "svg", 74)(26, LoginComponent_div_113_ng_container_8__svg_svg_26_Template, 4, 0, "svg", 74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 76);
    \u0275\u0275listener("click", function LoginComponent_div_113_ng_container_8_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.sendSignupVerificationOtp());
    });
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.signupData.fullName);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.signupData.username);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.signupData.email);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.signupData.mobile);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275property("type", ctx_r3.showCreatePassword ? "text" : "password");
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.signupData.createPassword);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r3.showCreatePassword);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.showCreatePassword);
    \u0275\u0275advance(4);
    \u0275\u0275property("type", ctx_r3.showConfirmPassword ? "text" : "password");
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.signupData.confirmPassword);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r3.showConfirmPassword);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.showConfirmPassword);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.isSendingSignupOtp);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isSendingSignupOtp ? "Sending OTP..." : "Verify Email & Continue", " ");
  }
}
function LoginComponent_div_113_div_9_input_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 86);
    \u0275\u0275listener("focus", function LoginComponent_div_113_div_9_input_7_Template_input_focus_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOtpFocus($event));
    })("input", function LoginComponent_div_113_div_9_input_7_Template_input_input_0_listener($event) {
      const i_r9 = \u0275\u0275restoreView(_r8).index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOtpInput(i_r9, $event, ctx_r3.signupOtp));
    })("paste", function LoginComponent_div_113_div_9_input_7_Template_input_paste_0_listener($event) {
      const i_r9 = \u0275\u0275restoreView(_r8).index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOtpPaste(i_r9, $event, ctx_r3.signupOtp));
    })("keydown", function LoginComponent_div_113_div_9_input_7_Template_input_keydown_0_listener($event) {
      const i_r9 = \u0275\u0275restoreView(_r8).index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOtpKeyDown(i_r9, $event, ctx_r3.signupOtp));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r9 = ctx.index;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r3.signupOtp[i_r9])("name", "signupOtp" + i_r9);
  }
}
function LoginComponent_div_113_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 79)(1, "p", 80);
    \u0275\u0275text(2, " Enter the 6-digit verification OTP sent to ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 81);
    \u0275\u0275template(7, LoginComponent_div_113_div_9_input_7_Template, 1, 2, "input", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 76);
    \u0275\u0275listener("click", function LoginComponent_div_113_div_9_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.submitSignup());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 83)(11, "button", 84);
    \u0275\u0275listener("click", function LoginComponent_div_113_div_9_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.backToSignupForm());
    });
    \u0275\u0275text(12, " \u2190 Edit details ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 85);
    \u0275\u0275listener("click", function LoginComponent_div_113_div_9_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.sendSignupVerificationOtp());
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.signupData.email);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r3.signupOtp)("ngForTrackBy", ctx_r3.trackByIndex);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.isSigningUp);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isSigningUp ? "Verifying & Creating..." : "Verify & Create Account", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r3.signupResendCooldown > 0 || ctx_r3.isSendingSignupOtp);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isSendingSignupOtp ? "Sending..." : ctx_r3.signupResendCooldown > 0 ? "Resend OTP (" + ctx_r3.signupResendCooldown + "s)" : "Resend OTP", " ");
  }
}
function LoginComponent_div_113_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275listener("click", function LoginComponent_div_113_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeSignup());
    });
    \u0275\u0275elementStart(1, "div", 63);
    \u0275\u0275listener("click", function LoginComponent_div_113_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(2, "button", 64);
    \u0275\u0275listener("click", function LoginComponent_div_113_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeSignup());
    });
    \u0275\u0275text(3, "\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, LoginComponent_div_113_div_6_Template, 7, 1, "div", 25)(7, LoginComponent_div_113_div_7_Template, 6, 1, "div", 24)(8, LoginComponent_div_113_ng_container_8_Template, 29, 14, "ng-container", 65)(9, LoginComponent_div_113_div_9_Template, 15, 7, "div", 66);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.signupStep === "otp" ? "Verify Gmail / Email" : "Create Account");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.signupError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.signupMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.signupStep === "form");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.signupStep === "otp");
  }
}
function LoginComponent_div_114_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 80);
    \u0275\u0275text(1, " Enter your registered email to receive a 6-digit verification OTP. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_114_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 80);
    \u0275\u0275text(1, " Enter the 6-digit OTP sent to ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.forgotEmail);
  }
}
function LoginComponent_div_114_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 80);
    \u0275\u0275text(1, " Create a new password for ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.forgotEmail);
  }
}
function LoginComponent_div_114_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 49);
    \u0275\u0275element(2, "circle", 53)(3, "line", 54)(4, "line", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.forgotError);
  }
}
function LoginComponent_div_114_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 49);
    \u0275\u0275element(2, "path", 50)(3, "polyline", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.forgotMessage);
  }
}
function LoginComponent_div_114_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "label");
    \u0275\u0275text(2, "Registered Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 91);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_114_ng_container_11_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.forgotEmail, $event) || (ctx_r3.forgotEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 76);
    \u0275\u0275listener("click", function LoginComponent_div_114_ng_container_11_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.sendForgotOtp());
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.forgotEmail);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.isSendingOtp);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isSendingOtp ? "Sending OTP..." : "Send OTP", " ");
  }
}
function LoginComponent_div_114_div_12_input_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 86);
    \u0275\u0275listener("focus", function LoginComponent_div_114_div_12_input_2_Template_input_focus_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOtpFocus($event));
    })("input", function LoginComponent_div_114_div_12_input_2_Template_input_input_0_listener($event) {
      const i_r14 = \u0275\u0275restoreView(_r13).index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOtpInput(i_r14, $event));
    })("paste", function LoginComponent_div_114_div_12_input_2_Template_input_paste_0_listener($event) {
      const i_r14 = \u0275\u0275restoreView(_r13).index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOtpPaste(i_r14, $event));
    })("keydown", function LoginComponent_div_114_div_12_input_2_Template_input_keydown_0_listener($event) {
      const i_r14 = \u0275\u0275restoreView(_r13).index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOtpKeyDown(i_r14, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r14 = ctx.index;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r3.otp[i_r14])("name", "otp" + i_r14);
  }
}
function LoginComponent_div_114_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 81);
    \u0275\u0275template(2, LoginComponent_div_114_div_12_input_2_Template, 1, 2, "input", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 76);
    \u0275\u0275listener("click", function LoginComponent_div_114_div_12_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.verifyOtp());
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 83)(6, "button", 84);
    \u0275\u0275listener("click", function LoginComponent_div_114_div_12_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.changeForgotEmail());
    });
    \u0275\u0275text(7, " Change email ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 85);
    \u0275\u0275listener("click", function LoginComponent_div_114_div_12_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.sendForgotOtp());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r3.otp)("ngForTrackBy", ctx_r3.trackByIndex);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.isVerifyingOtp);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isVerifyingOtp ? "Verifying..." : "Verify OTP", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r3.resendCooldown > 0 || ctx_r3.isSendingOtp);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isSendingOtp ? "Sending..." : ctx_r3.resendCooldown > 0 ? "Resend OTP (" + ctx_r3.resendCooldown + "s)" : "Resend OTP", " ");
  }
}
function LoginComponent_div_114_div_13__svg_svg_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 78)(2, "circle", 58);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_114_div_13__svg_svg_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 59)(2, "path", 60)(3, "path", 61);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_114_div_13__svg_svg_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 78)(2, "circle", 58);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_114_div_13__svg_svg_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 59)(2, "path", 60)(3, "path", 61);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_114_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 92)(1, "label");
    \u0275\u0275text(2, "New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 71)(4, "input", 93);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_114_div_13_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.forgotNewPassword, $event) || (ctx_r3.forgotNewPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 73);
    \u0275\u0275listener("click", function LoginComponent_div_114_div_13_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.showForgotNewPassword = !ctx_r3.showForgotNewPassword);
    });
    \u0275\u0275template(6, LoginComponent_div_114_div_13__svg_svg_6_Template, 3, 0, "svg", 74)(7, LoginComponent_div_114_div_13__svg_svg_7_Template, 4, 0, "svg", 74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "label");
    \u0275\u0275text(9, "Confirm New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 71)(11, "input", 94);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_114_div_13_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.forgotConfirmPassword, $event) || (ctx_r3.forgotConfirmPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 73);
    \u0275\u0275listener("click", function LoginComponent_div_114_div_13_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.showForgotConfirmPassword = !ctx_r3.showForgotConfirmPassword);
    });
    \u0275\u0275template(13, LoginComponent_div_114_div_13__svg_svg_13_Template, 3, 0, "svg", 74)(14, LoginComponent_div_114_div_13__svg_svg_14_Template, 4, 0, "svg", 74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 76);
    \u0275\u0275listener("click", function LoginComponent_div_114_div_13_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.submitResetPassword());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("type", ctx_r3.showForgotNewPassword ? "text" : "password");
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.forgotNewPassword);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r3.showForgotNewPassword);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.showForgotNewPassword);
    \u0275\u0275advance(4);
    \u0275\u0275property("type", ctx_r3.showForgotConfirmPassword ? "text" : "password");
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.forgotConfirmPassword);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r3.showForgotConfirmPassword);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.showForgotConfirmPassword);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.isResettingPassword);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isResettingPassword ? "Resetting..." : "Reset Password", " ");
  }
}
function LoginComponent_div_114_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275listener("click", function LoginComponent_div_114_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeForgotPassword());
    });
    \u0275\u0275elementStart(1, "div", 87);
    \u0275\u0275listener("click", function LoginComponent_div_114_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(2, "button", 64);
    \u0275\u0275listener("click", function LoginComponent_div_114_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeForgotPassword());
    });
    \u0275\u0275text(3, "\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, LoginComponent_div_114_p_6_Template, 2, 0, "p", 88)(7, LoginComponent_div_114_p_7_Template, 5, 1, "p", 88)(8, LoginComponent_div_114_p_8_Template, 5, 1, "p", 88)(9, LoginComponent_div_114_div_9_Template, 7, 1, "div", 25)(10, LoginComponent_div_114_div_10_Template, 6, 1, "div", 24)(11, LoginComponent_div_114_ng_container_11_Template, 6, 3, "ng-container", 65)(12, LoginComponent_div_114_div_12_Template, 10, 6, "div", 66)(13, LoginComponent_div_114_div_13_Template, 17, 10, "div", 89);
    \u0275\u0275elementStart(14, "button", 90);
    \u0275\u0275listener("click", function LoginComponent_div_114_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeForgotPassword());
    });
    \u0275\u0275text(15, " Back to Login ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.forgotStep === "reset" ? "Reset Password" : "Forgot Password?");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.forgotStep === "email");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.forgotStep === "otp");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.forgotStep === "reset");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.forgotError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.forgotMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.forgotStep === "email");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.forgotStep === "otp");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.forgotStep === "reset");
  }
}
var LoginComponent = class _LoginComponent {
  constructor(router, authService, cdr) {
    this.router = router;
    this.authService = authService;
    this.cdr = cdr;
  }
  router;
  authService;
  cdr;
  username = "";
  password = "";
  rememberMe = false;
  showPassword = false;
  showForgotPassword = false;
  forgotStep = "email";
  forgotEmail = "";
  otp = ["", "", "", "", "", ""];
  resetToken = "";
  forgotNewPassword = "";
  forgotConfirmPassword = "";
  showForgotNewPassword = false;
  showForgotConfirmPassword = false;
  forgotError = "";
  forgotMessage = "";
  isSendingOtp = false;
  isVerifyingOtp = false;
  isResettingPassword = false;
  resendCooldown = 0;
  resendTimer;
  errorMessage = "";
  successMessage = "";
  signupError = "";
  isLoggingIn = false;
  showSignup = false;
  signupStep = "form";
  signupOtp = ["", "", "", "", "", ""];
  signupMessage = "";
  isSendingSignupOtp = false;
  signupResendCooldown = 0;
  signupResendTimer;
  signupData = {
    fullName: "",
    username: "",
    email: "",
    mobile: "",
    createPassword: "",
    confirmPassword: ""
  };
  showCreatePassword = false;
  showConfirmPassword = false;
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  images = [
    "/asset/helping-person1.png",
    "/asset/helping-person2.png",
    "/asset/helping-person3.png"
  ];
  currentSlide = 0;
  sliderInterval;
  isSigningUp = false;
  ngOnInit() {
    this.startSliderTimer();
  }
  // Existing auth & slider logic
  startSliderTimer() {
    this.sliderInterval = setInterval(() => {
      this.currentSlide++;
      if (this.currentSlide >= this.images.length) {
        this.currentSlide = 0;
      }
      this.cdr.markForCheck();
    }, 5e3);
  }
  goToSlide(index) {
    this.currentSlide = index;
    if (this.sliderInterval) {
      clearInterval(this.sliderInterval);
    }
    this.startSliderTimer();
  }
  openSignup(event) {
    event.preventDefault();
    this.successMessage = "";
    this.errorMessage = "";
    this.signupError = "";
    this.signupMessage = "";
    this.signupStep = "form";
    this.signupOtp = ["", "", "", "", "", ""];
    this.stopSignupResendTimer();
    this.showSignup = true;
  }
  closeSignup() {
    this.showSignup = false;
    this.signupError = "";
    this.signupMessage = "";
    this.signupStep = "form";
    this.signupOtp = ["", "", "", "", "", ""];
    this.stopSignupResendTimer();
  }
  startSignupResendTimer() {
    this.stopSignupResendTimer();
    this.signupResendCooldown = 30;
    this.signupResendTimer = setInterval(() => {
      this.signupResendCooldown = Math.max(0, this.signupResendCooldown - 1);
      if (this.signupResendCooldown === 0) {
        this.stopSignupResendTimer();
      }
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    }, 1e3);
  }
  stopSignupResendTimer() {
    if (this.signupResendTimer) {
      clearInterval(this.signupResendTimer);
      this.signupResendTimer = void 0;
    }
    this.signupResendCooldown = 0;
  }
  backToSignupForm() {
    this.signupStep = "form";
    this.signupOtp = ["", "", "", "", "", ""];
    this.signupError = "";
    this.signupMessage = "";
    this.stopSignupResendTimer();
  }
  openForgotPassword(event) {
    event.preventDefault();
    this.showSignup = false;
    this.showForgotPassword = true;
    this.forgotStep = "email";
    this.forgotEmail = "";
    this.otp = ["", "", "", "", "", ""];
    this.resetToken = "";
    this.forgotNewPassword = "";
    this.forgotConfirmPassword = "";
    this.showForgotNewPassword = false;
    this.showForgotConfirmPassword = false;
    this.forgotError = "";
    this.forgotMessage = "";
    this.stopResendTimer();
  }
  closeForgotPassword() {
    this.showForgotPassword = false;
    this.forgotError = "";
    this.forgotMessage = "";
    this.stopResendTimer();
  }
  startResendTimer() {
    this.stopResendTimer();
    this.resendCooldown = 30;
    this.resendTimer = setInterval(() => {
      this.resendCooldown = Math.max(0, this.resendCooldown - 1);
      if (this.resendCooldown === 0) {
        this.stopResendTimer();
      }
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    }, 1e3);
  }
  stopResendTimer() {
    if (this.resendTimer) {
      clearInterval(this.resendTimer);
      this.resendTimer = void 0;
    }
    this.resendCooldown = 0;
  }
  changeForgotEmail() {
    this.forgotStep = "email";
    this.otp = ["", "", "", "", "", ""];
    this.forgotError = "";
    this.forgotMessage = "";
    this.stopResendTimer();
  }
  sendForgotOtp() {
    this.forgotError = "";
    this.forgotMessage = "";
    const email = this.forgotEmail.trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.forgotError = "Please enter a valid registered email address.";
      this.cdr.detectChanges();
      return;
    }
    this.isSendingOtp = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();
    this.authService.sendForgotPasswordOtp(email).pipe(timeout(2e4), finalize(() => {
      this.isSendingOtp = false;
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    })).subscribe({
      next: (res) => {
        this.forgotEmail = email;
        this.forgotStep = "otp";
        this.otp = ["", "", "", "", "", ""];
        this.forgotMessage = res?.message || `OTP sent to ${email}`;
        this.startResendTimer();
      },
      error: (err) => {
        this.forgotError = err?.name === "TimeoutError" ? "Request timed out while sending OTP. Please check your internet connection and backend server." : err?.error?.message || (err?.status === 0 ? "Cannot reach backend server. Please verify port 5000 is running." : "Failed to send OTP. Please try again.");
      }
    });
  }
  trackByIndex(index) {
    return index;
  }
  onOtpFocus(event) {
    const input = event.target;
    input?.select();
  }
  onOtpPaste(index, event, targetOtp = this.otp) {
    event.preventDefault();
    const pasted = (event.clipboardData?.getData("text") || "").replace(/[^0-9]/g, "");
    if (!pasted)
      return;
    const input = event.target;
    const boxes = input.parentElement?.querySelectorAll("input");
    for (let offset = 0; offset < pasted.length && index + offset < 6; offset++) {
      targetOtp[index + offset] = pasted[offset];
      if (boxes && boxes[index + offset]) {
        boxes[index + offset].value = pasted[offset];
      }
    }
    const focusIdx = Math.min(5, index + pasted.length - 1);
    const nextEmpty = Math.min(5, index + pasted.length);
    const targetFocus = boxes && boxes[nextEmpty] && !targetOtp[nextEmpty] ? nextEmpty : focusIdx;
    if (boxes && boxes[targetFocus]) {
      boxes[targetFocus].focus();
    }
  }
  onOtpInput(index, event, targetOtp = this.otp) {
    const input = event.target;
    const cleaned = (input.value || "").replace(/[^0-9]/g, "");
    if (cleaned.length > 2) {
      const boxes = input.parentElement?.querySelectorAll("input");
      for (let offset = 0; offset < cleaned.length && index + offset < 6; offset++) {
        targetOtp[index + offset] = cleaned[offset];
        if (boxes && boxes[index + offset]) {
          boxes[index + offset].value = cleaned[offset];
        }
      }
      const nextIndex = Math.min(5, index + cleaned.length);
      if (boxes && boxes[nextIndex]) {
        boxes[nextIndex].focus();
      }
      return;
    }
    const digit = cleaned.length > 1 ? cleaned.slice(-1) : cleaned;
    targetOtp[index] = digit;
    input.value = digit;
    if (digit && index < 5) {
      const nextEl = input.nextElementSibling;
      nextEl?.focus();
    }
  }
  onOtpKeyDown(index, event, targetOtp = this.otp) {
    const input = event.target;
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      const prevEl = input.previousElementSibling;
      prevEl?.focus();
      return;
    }
    if (event.key === "ArrowRight" && index < 5) {
      event.preventDefault();
      const nextEl = input.nextElementSibling;
      nextEl?.focus();
      return;
    }
    if (event.key === "Backspace") {
      if (targetOtp[index]) {
        targetOtp[index] = "";
        input.value = "";
        event.preventDefault();
      } else if (index > 0) {
        const prevEl = input.previousElementSibling;
        if (prevEl) {
          targetOtp[index - 1] = "";
          prevEl.value = "";
          prevEl.focus();
          event.preventDefault();
        }
      }
    }
  }
  verifyOtp() {
    this.forgotError = "";
    this.forgotMessage = "";
    const enteredOtp = this.otp.join("");
    if (!/^\d{6}$/.test(enteredOtp)) {
      this.forgotError = "Please enter the 6-digit OTP sent to your email.";
      this.cdr.detectChanges();
      return;
    }
    this.isVerifyingOtp = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();
    this.authService.verifyForgotPasswordOtp(this.forgotEmail.trim().toLowerCase(), enteredOtp).pipe(timeout(15e3), finalize(() => {
      this.isVerifyingOtp = false;
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    })).subscribe({
      next: (res) => {
        this.resetToken = res?.resetToken || "";
        this.forgotStep = "reset";
        this.forgotMessage = res?.message || "OTP verified. Please enter your new password.";
        this.stopResendTimer();
      },
      error: (err) => {
        this.forgotError = err?.name === "TimeoutError" ? "Verification timed out. Please try again." : err?.error?.message || "Invalid or expired OTP.";
      }
    });
  }
  submitResetPassword() {
    this.forgotError = "";
    this.forgotMessage = "";
    if (this.forgotNewPassword.length < 8) {
      this.forgotError = "New password must contain at least 8 characters.";
      this.cdr.detectChanges();
      return;
    }
    if (this.forgotNewPassword !== this.forgotConfirmPassword) {
      this.forgotError = "Passwords do not match.";
      this.cdr.detectChanges();
      return;
    }
    this.isResettingPassword = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();
    this.authService.resetPasswordWithOtp({
      email: this.forgotEmail.trim().toLowerCase(),
      resetToken: this.resetToken,
      newPassword: this.forgotNewPassword,
      confirmPassword: this.forgotConfirmPassword
    }).pipe(timeout(15e3), finalize(() => {
      this.isResettingPassword = false;
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    })).subscribe({
      next: (res) => {
        if (res?.username) {
          this.username = res.username;
        }
        this.password = "";
        this.errorMessage = "";
        this.successMessage = res?.message || "Password reset successfully! Please log in.";
        this.closeForgotPassword();
      },
      error: (err) => {
        this.forgotError = err?.name === "TimeoutError" ? "Reset timed out. Please try again." : err?.error?.message || "Failed to reset password. Please try again.";
      }
    });
  }
  buildValidatedSignupPayload() {
    if (!this.signupData.fullName.trim() || !this.signupData.username.trim() || !this.signupData.email.trim() || !this.signupData.mobile.trim() || !this.signupData.createPassword || !this.signupData.confirmPassword) {
      this.signupError = "Please fill all fields";
      this.cdr.detectChanges();
      return null;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.signupData.email.trim())) {
      this.signupError = "Please enter a valid Gmail / email address";
      this.cdr.detectChanges();
      return null;
    }
    if (!/^\d{10,15}$/.test(this.signupData.mobile.trim())) {
      this.signupError = "Enter a valid 10-digit mobile number";
      this.cdr.detectChanges();
      return null;
    }
    if (this.signupData.createPassword.length < 8) {
      this.signupError = "Password must contain at least 8 characters";
      this.cdr.detectChanges();
      return null;
    }
    if (this.signupData.createPassword !== this.signupData.confirmPassword) {
      this.signupError = "Passwords do not match";
      this.cdr.detectChanges();
      return null;
    }
    return {
      fullName: this.signupData.fullName.trim(),
      username: this.signupData.username.trim(),
      email: this.signupData.email.trim().toLowerCase(),
      mobileNumber: this.signupData.mobile.trim(),
      password: this.signupData.createPassword,
      confirmPassword: this.signupData.confirmPassword
    };
  }
  sendSignupVerificationOtp() {
    this.signupError = "";
    this.signupMessage = "";
    const payload = this.buildValidatedSignupPayload();
    if (!payload)
      return;
    this.isSendingSignupOtp = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();
    this.authService.sendSignupOtp(payload).pipe(timeout(2e4), finalize(() => {
      this.isSendingSignupOtp = false;
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    })).subscribe({
      next: (res) => {
        this.signupStep = "otp";
        this.signupOtp = ["", "", "", "", "", ""];
        this.signupMessage = res?.message || `Verification OTP sent to ${payload.email}`;
        this.startSignupResendTimer();
      },
      error: (error) => {
        this.signupError = error?.name === "TimeoutError" ? "Request timed out while sending verification OTP. Please check your internet connection and backend server." : error.error?.message || (error.status === 0 ? "Cannot reach backend server. Please verify port 5000 is running." : "Failed to send verification OTP. Please try again.");
      }
    });
  }
  submitSignup() {
    this.signupError = "";
    this.signupMessage = "";
    const payload = this.buildValidatedSignupPayload();
    if (!payload)
      return;
    const enteredOtp = this.signupOtp.join("");
    if (!/^\d{6}$/.test(enteredOtp)) {
      this.signupError = "Please enter the 6-digit OTP sent to your email.";
      this.cdr.detectChanges();
      return;
    }
    this.isSigningUp = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();
    this.authService.signup(__spreadProps(__spreadValues({}, payload), { otp: enteredOtp })).pipe(timeout(15e3), finalize(() => {
      this.isSigningUp = false;
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    })).subscribe({
      next: () => {
        this.showSignup = false;
        this.signupStep = "form";
        this.signupOtp = ["", "", "", "", "", ""];
        this.signupError = "";
        this.signupMessage = "";
        this.stopSignupResendTimer();
        this.username = payload.username;
        this.password = payload.password;
        this.successMessage = "Email verified & account created successfully! Please click Login to continue to your Dashboard.";
        this.errorMessage = "";
        this.signupData = {
          fullName: "",
          username: "",
          email: "",
          mobile: "",
          createPassword: "",
          confirmPassword: ""
        };
      },
      error: (error) => {
        const msg = error?.name === "TimeoutError" ? "Verification timed out. Please try again." : error.error?.message || (error.status === 0 ? "Cannot reach backend server. Please verify port 5000 is running." : "OTP verification failed. Please try again.");
        this.signupError = msg;
      }
    });
  }
  loginUser() {
    if (!this.username.trim() || !this.password) {
      this.errorMessage = "Please enter your username and password";
      this.successMessage = "";
      this.cdr.detectChanges();
      return;
    }
    this.errorMessage = "";
    this.isLoggingIn = true;
    this.cdr.detectChanges();
    this.authService.login({
      username: this.username.trim(),
      password: this.password
    }).subscribe({
      next: (res) => {
        this.isLoggingIn = false;
        this.errorMessage = "";
        this.successMessage = "";
        this.cdr.detectChanges();
        this.router.navigate([this.authService.getDefaultAuthorizedRoute()]);
      },
      error: (err) => {
        this.isLoggingIn = false;
        this.errorMessage = err.error?.message || "Invalid username or password";
        this.cdr.detectChanges();
      }
    });
  }
  refreshPage() {
    window.location.reload();
  }
  ngOnDestroy() {
    if (this.sliderInterval) {
      clearInterval(this.sliderInterval);
    }
    this.stopResendTimer();
    this.stopSignupResendTimer();
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 115, vars: 16, consts: [[1, "page"], [1, "site-header"], [1, "header-brand"], ["src", "/asset/logo.png", "alt", "Sanmarkkam Logo"], [1, "header-badge"], ["src", "/asset/logo111.png", "alt", "Logo"], [1, "content-layout"], [1, "left"], ["aria-hidden", "true", 1, "dots"], [1, "message"], [1, "impact-tags"], [1, "impact-tag"], [1, "photo-slider"], [1, "slides-track"], ["class", "slide", 4, "ngFor", "ngForOf"], [1, "wave"], [1, "slider-dots"], ["type", "button", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "right"], [1, "right-container"], [1, "card"], [1, "welcome"], [1, "desc"], [3, "ngSubmit"], ["class", "login-success-banner", 4, "ngIf"], ["class", "login-error-banner", 4, "ngIf"], [1, "input-box"], ["for", "username"], ["id", "username", "name", "username", "type", "text", "placeholder", "Enter username", "autocomplete", "username", "required", "", 3, "ngModelChange", "ngModel"], ["for", "password"], [1, "password-wrapper"], ["id", "password", "name", "password", "placeholder", "Enter password", "autocomplete", "current-password", "required", "", 3, "ngModelChange", "type", "ngModel"], ["type", "button", "aria-label", "Show or hide password", 1, "eye", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "19", "height", "19", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", 4, "ngIf"], [1, "remember-row"], [1, "remember-label"], ["type", "checkbox", "name", "rememberMe", 3, "ngModelChange", "ngModel"], ["href", "#", 1, "forgot-link", 3, "click"], ["type", "submit", 1, "login", 3, "disabled"], [1, "divider"], [1, "signup-text"], ["href", "#", 3, "click"], [1, "tamil-quote"], [1, "lamp"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "slide"], ["alt", "Helping person", 3, "src"], ["type", "button", 3, "click"], [1, "login-success-banner"], ["width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M22 11.08V12a10 10 0 1 1-5.93-9.14"], ["points", "22 4 12 14.01 9 11.01"], [1, "login-error-banner"], ["cx", "12", "cy", "12", "r", "10"], ["x1", "12", "y1", "8", "x2", "12", "y2", "12"], ["x1", "12", "y1", "16", "x2", "12.01", "y2", "16"], ["xmlns", "http://www.w3.org/2000/svg", "width", "19", "height", "19", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"], ["cx", "12", "cy", "12", "r", "3"], ["d", "M3 3l18 18"], ["d", "M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.2 4.1"], ["d", "M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.4 4-1"], [1, "modal-overlay", 3, "click"], [1, "signup-popup", 3, "click"], ["type", "button", 1, "close-btn", 3, "click"], [4, "ngIf"], ["class", "otp-section", 4, "ngIf"], ["type", "text", "placeholder", "Enter full name", "name", "fullName", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Enter username", "name", "username", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "Enter email address", "name", "email", 3, "ngModelChange", "ngModel"], ["type", "tel", "placeholder", "Enter mobile number", "name", "mobile", "maxlength", "10", 3, "ngModelChange", "ngModel"], [1, "password-field"], ["placeholder", "Create password", "name", "createPassword", 3, "ngModelChange", "type", "ngModel"], ["type", "button", 1, "password-eye", 3, "click"], ["viewBox", "0 0 24 24", "width", "20", "height", "20", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", 4, "ngIf"], ["placeholder", "Confirm password", "name", "confirmPassword", 3, "ngModelChange", "type", "ngModel"], ["type", "button", 1, "signup-submit", 3, "click", "disabled"], ["viewBox", "0 0 24 24", "width", "20", "height", "20", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8"], ["d", "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"], [1, "otp-section"], [1, "forgot-description"], [1, "otp-boxes"], ["type", "text", "inputmode", "numeric", "autocomplete", "one-time-code", "class", "otp-input", 3, "value", "name", "focus", "input", "paste", "keydown", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "otp-resend-row"], ["type", "button", 1, "forgot-link-btn", 3, "click"], ["type", "button", 1, "otp-resend-btn", 3, "click", "disabled"], ["type", "text", "inputmode", "numeric", "autocomplete", "one-time-code", 1, "otp-input", 3, "focus", "input", "paste", "keydown", "value", "name"], [1, "signup-popup", "forgot-popup", 3, "click"], ["class", "forgot-description", 4, "ngIf"], ["class", "forgot-reset-fields", 4, "ngIf"], ["type", "button", 1, "back-login", 3, "click"], ["type", "email", "name", "forgotEmail", "placeholder", "Enter your registered email", 3, "ngModelChange", "ngModel"], [1, "forgot-reset-fields"], ["placeholder", "At least 8 characters", "name", "forgotNewPassword", 3, "ngModelChange", "type", "ngModel"], ["placeholder", "Re-enter new password", "name", "forgotConfirmPassword", 3, "ngModelChange", "type", "ngModel"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "div")(5, "h1");
      \u0275\u0275text(6, "Sanmarkkam");
      \u0275\u0275elementStart(7, "span");
      \u0275\u0275text(8, ".org");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "p");
      \u0275\u0275text(10, " \u2022Share \xA0 \u2022 Support \xA0 \u2022 Build a Better Tomorrow");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 4);
      \u0275\u0275element(12, "img", 5);
      \u0275\u0275elementStart(13, "div")(14, "strong");
      \u0275\u0275text(15, "Give With Love");
      \u0275\u0275elementEnd();
      \u0275\u0275element(16, "hr");
      \u0275\u0275elementStart(17, "strong");
      \u0275\u0275text(18, "change A Life");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(19, "div", 6)(20, "section", 7)(21, "div", 8);
      \u0275\u0275element(22, "i")(23, "i")(24, "i")(25, "i")(26, "i")(27, "i")(28, "i")(29, "i")(30, "i");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 9)(32, "h2");
      \u0275\u0275text(33, " Your Kindness");
      \u0275\u0275element(34, "br");
      \u0275\u0275text(35, " Creates ");
      \u0275\u0275elementStart(36, "span");
      \u0275\u0275text(37, "Change");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "div", 10)(39, "span", 11)(40, "b");
      \u0275\u0275text(41, "\u2022");
      \u0275\u0275elementEnd();
      \u0275\u0275text(42, " Together");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "span", 11)(44, "b");
      \u0275\u0275text(45, "\u2022");
      \u0275\u0275elementEnd();
      \u0275\u0275text(46, " support");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "span", 11)(48, "b");
      \u0275\u0275text(49, "\u2022");
      \u0275\u0275elementEnd();
      \u0275\u0275text(50, " Spread Hope");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "span", 11)(52, "b");
      \u0275\u0275text(53, "\u2022");
      \u0275\u0275elementEnd();
      \u0275\u0275text(54, " Your Gift");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(55, "div", 12)(56, "div", 13);
      \u0275\u0275template(57, LoginComponent_div_57_Template, 2, 1, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275element(58, "div", 15);
      \u0275\u0275elementStart(59, "div", 16);
      \u0275\u0275template(60, LoginComponent_button_60_Template, 1, 3, "button", 17);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(61, "section", 18)(62, "div", 19)(63, "div", 20)(64, "div", 21);
      \u0275\u0275text(65, " WELCOME BACK ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "h2");
      \u0275\u0275text(67, "Sign In");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "p", 22);
      \u0275\u0275text(69, " Enter your username and password to continue ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "form", 23);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_70_listener() {
        return ctx.loginUser();
      });
      \u0275\u0275template(71, LoginComponent_div_71_Template, 6, 1, "div", 24)(72, LoginComponent_div_72_Template, 7, 1, "div", 25);
      \u0275\u0275elementStart(73, "div", 26)(74, "label", 27);
      \u0275\u0275text(75, "Username");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "input", 28);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_76_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.username, $event) || (ctx.username = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(77, "div", 26)(78, "label", 29);
      \u0275\u0275text(79, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "div", 30)(81, "input", 31);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_81_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "button", 32);
      \u0275\u0275listener("click", function LoginComponent_Template_button_click_82_listener() {
        return ctx.togglePassword();
      });
      \u0275\u0275template(83, LoginComponent__svg_svg_83_Template, 3, 0, "svg", 33)(84, LoginComponent__svg_svg_84_Template, 4, 0, "svg", 33);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(85, "div", 34)(86, "label", 35)(87, "input", 36);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_87_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.rememberMe, $event) || (ctx.rememberMe = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "span");
      \u0275\u0275text(89, "Remember me");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(90, "a", 37);
      \u0275\u0275listener("click", function LoginComponent_Template_a_click_90_listener($event) {
        return ctx.openForgotPassword($event);
      });
      \u0275\u0275text(91, " Forgot password?\n");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(92, "button", 38);
      \u0275\u0275text(93);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(94, "div", 39);
      \u0275\u0275element(95, "span");
      \u0275\u0275elementStart(96, "div");
      \u0275\u0275text(97, "OR");
      \u0275\u0275elementEnd();
      \u0275\u0275element(98, "span");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "div", 40);
      \u0275\u0275text(100, " Don't have an account? ");
      \u0275\u0275elementStart(101, "a", 41);
      \u0275\u0275listener("click", function LoginComponent_Template_a_click_101_listener($event) {
        return ctx.openSignup($event);
      });
      \u0275\u0275text(102, "Sign Up");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(103, "br");
      \u0275\u0275elementStart(104, "div", 42)(105, "span", 43);
      \u0275\u0275text(106, "\u{1FA94}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(107, "p");
      \u0275\u0275text(108, '"\u0B85\u0BB1\u0BBF\u0BB5\u0BC1 \u0BB5\u0BBF\u0BB3\u0B99\u0BCD\u0B95\u0BBF\u0BAF \u0B9C\u0BC0\u0BB5\u0BB0\u0BCD\u0B95\u0BB3\u0BC1\u0B95\u0BCD\u0B95\u0BC1');
      \u0275\u0275element(109, "br");
      \u0275\u0275text(110, ' \u0B9C\u0BC0\u0BB5\u0B95\u0BBE\u0BB0\u0BC1\u0BA3\u0BCD\u0BAF\u0BAE\u0BC7 \u0B95\u0B9F\u0BB5\u0BC1\u0BB3\u0BCD \u0BB5\u0BB4\u0BBF\u0BAA\u0BBE\u0B9F\u0BC1"');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "span", 43);
      \u0275\u0275text(112, "\u{1FA94}");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(113, LoginComponent_div_113_Template, 10, 5, "div", 44)(114, LoginComponent_div_114_Template, 16, 9, "div", 44);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(56);
      \u0275\u0275styleProp("transform", "translateX(-" + ctx.currentSlide * 100 + "%)");
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.images);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.images);
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.successMessage);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.username);
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275property("type", ctx.showPassword ? "text" : "password");
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.showPassword);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showPassword);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.rememberMe);
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isLoggingIn);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isLoggingIn ? "Logging in..." : "Login \xA0 \u2192", " ");
      \u0275\u0275advance(20);
      \u0275\u0275property("ngIf", ctx.showSignup);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showForgotPassword);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm, CommonModule, NgForOf, NgIf], styles: ['\n*[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n}\n.page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  display: flex;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    Helvetica,\n    Arial,\n    sans-serif;\n  background: #ffffff;\n  color: #172033;\n}\n.left[_ngcontent-%COMP%] {\n  width: 52%;\n  min-height: 100vh;\n  position: relative;\n  padding: 44px 6.5%;\n  display: flex;\n  flex-direction: column;\n  background: #ffffff;\n  overflow: hidden;\n}\n.dots[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 36px;\n  right: 40px;\n  display: grid;\n  grid-template-columns: repeat(3, 6px);\n  gap: 8px;\n  opacity: 0.35;\n  z-index: 5;\n  pointer-events: none;\n}\n.dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: block;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #f3b000;\n}\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  z-index: 10;\n  position: relative;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  flex-shrink: 0;\n  cursor: pointer;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.2s ease;\n}\n.logo[_ngcontent-%COMP%]:hover {\n  transform: scale(1.05);\n}\n.logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n}\n.brand-content[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.brand-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: clamp(24px, 2.4vw, 32px);\n  font-weight: 750;\n  color: #14213d;\n  letter-spacing: -0.5px;\n  line-height: 1.2;\n}\n.brand-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #f3b000;\n}\n.brand-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 5px;\n  color: #687184;\n  font-size: 13px;\n  line-height: 1.4;\n  font-weight: 500;\n}\n.message[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  box-sizing: border-box;\n  padding: 12px 32px 16px 48px;\n  margin: 0;\n  text-align: left;\n  z-index: 2;\n}\n.message[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  padding: 0;\n  font-size: 36px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.5px;\n  color: #172B4D;\n}\n.message[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #F5A900;\n}\n.impact-tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 10px 18px;\n  margin: 0;\n  padding: 0;\n}\n.impact-tag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin: 0;\n  padding: 0;\n  font-size: 13px;\n  line-height: 1.5;\n  white-space: nowrap;\n  color: #263858;\n}\n.impact-tag[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: #F5A900;\n  font-weight: 800;\n}\n.photo-slider[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  width: 100%;\n  height: 56%;\n  overflow: hidden;\n  z-index: 2;\n}\n.slides-track[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  height: 100%;\n  transition: transform 0.85s cubic-bezier(0.25, 1, 0.5, 1);\n  will-change: transform;\n}\n.slide[_ngcontent-%COMP%] {\n  flex: 0 0 100%;\n  width: 100%;\n  height: 100%;\n  position: relative;\n  overflow: hidden;\n}\n.slide[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 35%;\n  display: block;\n}\n.wave[_ngcontent-%COMP%] {\n  position: absolute;\n  left: -5%;\n  bottom: -92%;\n  width: 110%;\n  height: 115%;\n  background: #ffd33d;\n  border-radius: 50%;\n  z-index: 5;\n  pointer-events: none;\n}\n.slider-dots[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 10;\n  bottom: 16px;\n  left: 50%;\n  transform: translateX(-50%);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.slider-dots[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.85);\n  cursor: pointer;\n  transition: all 0.25s ease;\n}\n.slider-dots[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  width: 22px;\n  border-radius: 10px;\n  background: #14213d;\n}\n.right[_ngcontent-%COMP%] {\n  width: 48%;\n  min-height: 100vh;\n  padding: 40px 32px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  overflow-y: auto;\n  background:\n    radial-gradient(\n      circle at top left,\n      #fff8dc 0%,\n      transparent 55%),\n    #ffffff;\n}\n.right-container[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  margin: auto 0;\n}\n.logo-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 20px;\n  padding: 8px 14px;\n  background: #ffffff;\n  border: 1px solid #f2e9cb;\n  border-radius: 40px;\n  box-shadow: 0 4px 16px rgba(20, 33, 61, 0.05);\n}\n.company-logo[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  object-fit: contain;\n  border-radius: 50%;\n  display: block;\n}\n.logo-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n}\n.logo-sub[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #7b8494;\n  line-height: 1.25;\n}\n.logo-main[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  font-weight: 750;\n  color: #14213d;\n  line-height: 1.25;\n}\n.card[_ngcontent-%COMP%] {\n  width: 100%;\n  background: #ffffff;\n  border: 1.5px solid #f2ece0;\n  border-radius: 20px;\n  padding: 34px 34px 28px;\n  box-shadow: 0 16px 45px rgba(20, 33, 61, 0.07), 0 2px 8px rgba(20, 33, 61, 0.03);\n}\n.welcome[_ngcontent-%COMP%] {\n  color: #d49b00;\n  font-size: 11px;\n  font-weight: 750;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n  margin-bottom: 4px;\n}\n.card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  color: #14213d;\n  margin-bottom: 6px;\n  letter-spacing: -0.4px;\n}\n.desc[_ngcontent-%COMP%] {\n  color: #687184;\n  font-size: 13.5px;\n  line-height: 1.5;\n  margin-bottom: 22px;\n}\n.input-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  margin-bottom: 16px;\n}\n.input-box[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 6px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #2d3748;\n}\n.input-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 46px;\n  box-sizing: border-box;\n  padding: 0 14px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 10px;\n  font-size: 14.5px;\n  color: #1a202c;\n  background: #ffffff;\n  outline: none;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.input-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: #a0aec0;\n}\n.input-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #f0b600;\n  box-shadow: 0 0 0 3px rgba(240, 182, 0, 0.16);\n}\n.password-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n.password-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding-right: 44px;\n}\n.password-wrapper[_ngcontent-%COMP%]   .eye[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  color: #718096;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 4px;\n  border-radius: 4px;\n  outline: none;\n  transition: color 0.15s ease;\n}\n.password-wrapper[_ngcontent-%COMP%]   .eye[_ngcontent-%COMP%]:hover {\n  color: #14213d;\n}\n.password-wrapper[_ngcontent-%COMP%]   .eye[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #f4b400;\n}\n.remember-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin: 4px 0 20px;\n}\n.remember-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  color: #4a5568;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.remember-label[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  accent-color: #f5b400;\n  cursor: pointer;\n  margin: 0;\n}\n.forgot-link[_ngcontent-%COMP%] {\n  color: #d49b00;\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: color 0.15s ease;\n}\n.forgot-link[_ngcontent-%COMP%]:hover {\n  color: #b58400;\n  text-decoration: underline;\n}\n.login[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 48px;\n  border: none;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      90deg,\n      #F9E662,\n      #ffd83e);\n  font-size: 15px;\n  font-weight: 700;\n  color: #172033;\n  cursor: pointer;\n  box-shadow: 0 8px 20px rgba(238, 180, 0, 0.24);\n  transition:\n    transform 0.15s ease,\n    box-shadow 0.15s ease,\n    background 0.2s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n}\n.login[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 12px 24px rgba(238, 180, 0, 0.32);\n  background:\n    linear-gradient(\n      90deg,\n      #f5bc00,\n      #ffcf29);\n}\n.login[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.signup-text[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 10px;\n  color: #687184;\n  font-size: 13px;\n}\n.signup-text[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #d49b00;\n  font-weight: 600;\n  text-decoration: none;\n  margin-left: 4px;\n}\n.signup-text[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.divider[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin: 18px 0 14px;\n  color: #a0aec0;\n  font-size: 11.5px;\n  font-weight: 600;\n}\n.divider[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 1px;\n  background: #edf2f7;\n  flex: 1;\n}\n.footer[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #8fa0b5;\n  font-size: 11.5px;\n  font-weight: 500;\n}\n.footer[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: #ffca28;\n  margin: 0 5px;\n}\n@media (max-width: 1050px) {\n  .page[_ngcontent-%COMP%] {\n    flex-direction: column;\n    min-height: 100vh;\n  }\n  .left[_ngcontent-%COMP%] {\n    width: 100%;\n    min-height: 480px;\n    height: 480px;\n    padding: 36px 5%;\n  }\n  .right[_ngcontent-%COMP%] {\n    width: 100%;\n    min-height: auto;\n    padding: 40px 24px 60px;\n  }\n  .right-container[_ngcontent-%COMP%] {\n    max-width: 440px;\n  }\n}\n@media (max-width: 600px) {\n  .left[_ngcontent-%COMP%] {\n    min-height: 420px;\n    height: 420px;\n    padding: 28px 20px;\n  }\n  .brand[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .logo[_ngcontent-%COMP%] {\n    width: 50px;\n    height: 50px;\n  }\n  .brand-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .brand-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .message[_ngcontent-%COMP%] {\n    margin-top: 24px;\n  }\n  .message[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n  .card[_ngcontent-%COMP%] {\n    padding: 26px 20px;\n    border-radius: 16px;\n  }\n  .card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .right[_ngcontent-%COMP%] {\n    padding: 24px 16px 40px;\n  }\n}\n.login-error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #fef2f2;\n  border: 1.5px solid #fca5a5;\n  color: #dc2626;\n  padding: 10px 14px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  font-size: 13.5px;\n  font-weight: 500;\n  animation: _ngcontent-%COMP%_bannerFadeIn 0.25s ease-out;\n}\n.login-error-banner[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  stroke: #dc2626;\n}\n.login-success-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #f0fdf4;\n  border: 1.5px solid #86efac;\n  color: #15803d;\n  padding: 10px 14px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  font-size: 13.5px;\n  font-weight: 500;\n  animation: _ngcontent-%COMP%_bannerFadeIn 0.25s ease-out;\n}\n.login-success-banner[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  stroke: #16a34a;\n}\n@keyframes _ngcontent-%COMP%_bannerFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.tamil-quote[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  margin-top: 20px;\n  padding: -10px 10px;\n  width: 100%;\n  box-sizing: border-box;\n  background:\n    linear-gradient(\n      135deg,\n      #fff4bd 0%,\n      #ffffff 50%,\n      #ffdf55 100%);\n  border-radius: 12px;\n  border: 1px solid #ffe38a;\n}\n.tamil-quote[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  line-height: 1.5;\n  text-align: center;\n  color: #111827;\n  margin: 0;\n}\n.lamp[_ngcontent-%COMP%] {\n  font-size: 8px;\n  flex-shrink: 0;\n}\n.site-header[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 80px;\n  padding: 12px 5%;\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  background: #F9E662;\n  color: #172B4D;\n  position: relative;\n  z-index: 10;\n}\n.header-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-left: 0;\n}\n.header-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  object-fit: contain;\n  flex-shrink: 0;\n}\n.header-brand[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: clamp(22px, 2.5vw, 30px);\n  font-weight: 800;\n  color: #172B4D;\n  line-height: 1.15;\n}\n.header-brand[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #FFFFFF;\n}\n.header-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 3px 0 0;\n  font-size: 13px;\n  color: #172B4D;\n}\n.header-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 18px;\n  border-radius: 50px;\n  background: #FFFFFF;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  flex-shrink: 0;\n}\n.header-badge[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 58px;\n  height: 58px;\n  object-fit: contain;\n}\n.header-badge[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.header-badge[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #172B4D;\n  text-transform: capitalize;\n}\n.header-badge[_ngcontent-%COMP%]   hr[_ngcontent-%COMP%] {\n  margin: 1px 0;\n  border: none;\n  border-top: 1px solid #e2e8f0;\n}\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  min-height: 100vh;\n  margin: 0;\n  padding: 0;\n  background: #ffffff;\n  box-sizing: border-box;\n}\n.content-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 52% 48%;\n  align-items: center;\n  width: 100%;\n  flex: 1;\n  min-height: calc(100vh - 80px);\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}\n.content-layout[_ngcontent-%COMP%]   .left[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 540px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding: 40px 6% 30px;\n  box-sizing: border-box;\n  overflow: hidden;\n  background: #ffffff;\n}\n.content-layout[_ngcontent-%COMP%]   .right[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px 6%;\n  box-sizing: border-box;\n  background: #ffffff;\n}\n.right-container[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 16px;\n  box-sizing: border-box;\n}\n.card[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 30px;\n  border-radius: 20px;\n  background: #ffffff;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);\n  border: 1px solid #f1f3f7;\n  box-sizing: border-box;\n}\n@media (max-width: 992px) {\n  .content-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    min-height: auto;\n  }\n  .content-layout[_ngcontent-%COMP%]   .left[_ngcontent-%COMP%] {\n    min-height: 380px;\n    height: auto;\n    padding: 30px 24px 10px;\n  }\n  .content-layout[_ngcontent-%COMP%]   .left[_ngcontent-%COMP%]   .photo-slider[_ngcontent-%COMP%] {\n    position: relative !important;\n    height: 220px !important;\n    margin-top: 16px !important;\n    bottom: auto !important;\n  }\n  .content-layout[_ngcontent-%COMP%]   .left[_ngcontent-%COMP%]   .yellow-curve[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .content-layout[_ngcontent-%COMP%]   .right[_ngcontent-%COMP%] {\n    padding: 24px 20px 48px;\n    height: auto;\n  }\n}\n@media (max-width: 768px) {\n  .site-header[_ngcontent-%COMP%] {\n    padding: 10px 16px;\n    min-height: 68px;\n  }\n  .header-brand[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .header-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 44px;\n    height: 44px;\n  }\n  .header-brand[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 21px;\n  }\n  .header-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 11.5px;\n  }\n  .header-badge[_ngcontent-%COMP%] {\n    padding: 6px 14px;\n  }\n  .header-badge[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 32px;\n    height: 32px;\n  }\n  .header-badge[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-size: 11.5px;\n  }\n  .card[_ngcontent-%COMP%] {\n    padding: 22px 18px;\n    border-radius: 16px;\n  }\n}\n@media (max-width: 520px) {\n  .site-header[_ngcontent-%COMP%] {\n    padding: 8px 14px;\n    min-height: 60px;\n  }\n  .header-badge[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .header-brand[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 19px;\n  }\n  .content-layout[_ngcontent-%COMP%]   .left[_ngcontent-%COMP%] {\n    min-height: auto;\n    padding: 20px 16px 0;\n  }\n  .content-layout[_ngcontent-%COMP%]   .left[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .content-layout[_ngcontent-%COMP%]   .left[_ngcontent-%COMP%]   .photo-slider[_ngcontent-%COMP%] {\n    height: 180px !important;\n  }\n  .content-layout[_ngcontent-%COMP%]   .right[_ngcontent-%COMP%] {\n    padding: 16px 14px 36px;\n  }\n  .card[_ngcontent-%COMP%] {\n    padding: 18px 14px;\n    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);\n  }\n  .tamil-quote[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9999;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.6);\n  padding: 20px;\n}\n.signup-popup[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 400px;\n  padding: 30px;\n  background: white;\n  border-radius: 18px;\n  box-sizing: border-box;\n}\n.signup-popup[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin: 12px 0 5px;\n}\n.signup-popup[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  padding: 10px;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  box-sizing: border-box;\n}\n.close-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  right: 12px;\n  border: none;\n  background: none;\n  font-size: 26px;\n  cursor: pointer;\n}\n.signup-submit[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 20px;\n  padding: 12px;\n  border: none;\n  border-radius: 8px;\n  background: #ffd33d;\n  cursor: pointer;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 9999;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.60);\n  padding: 20px;\n  box-sizing: border-box;\n}\n.signup-popup[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 440px;\n  max-height: 90vh;\n  overflow-y: auto;\n  padding: 30px;\n  background: #ffffff;\n  border-radius: 20px;\n  box-sizing: border-box;\n  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.20);\n}\n.signup-popup[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n  color: #14213d;\n  font-size: 24px;\n  font-weight: 700;\n  text-align: left;\n}\n.signup-popup[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin: 13px 0 6px;\n  color: #14213d;\n  font-size: 14px;\n  font-weight: 500;\n}\n.signup-popup[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 43px;\n  padding: 10px;\n  border: 1px solid #d8dce5;\n  border-radius: 9px;\n  outline: none;\n  background: #ffffff;\n  color: #172033;\n  font-size: 14px;\n  box-sizing: border-box;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.signup-popup[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #ffc928;\n  box-shadow: 0 0 0 3px rgba(255, 201, 40, 0.18);\n}\n.password-field[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.password-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding-right: 45px;\n}\n.password-eye[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  right: 10px;\n  transform: translateY(-50%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 4px;\n  border: none;\n  background: transparent;\n  color: #30384a;\n  cursor: pointer;\n}\n.close-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  right: 15px;\n  width: 30px;\n  height: 30px;\n  border: none;\n  border-radius: 50%;\n  background: transparent;\n  color: #111827;\n  font-size: 25px;\n  line-height: 1;\n  cursor: pointer;\n}\n.close-btn[_ngcontent-%COMP%]:hover {\n  background: #f1f2f5;\n}\n.signup-submit[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 44px;\n  margin-top: 22px;\n  padding: 12px;\n  border: none;\n  border-radius: 9px;\n  background: #ffd33d;\n  color: #171717;\n  font-size: 15px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s, transform 0.2s;\n}\n.signup-submit[_ngcontent-%COMP%]:hover {\n  background: #f5c21b;\n}\n.signup-submit[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n@media (max-width: 480px) {\n  .modal-overlay[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .signup-popup[_ngcontent-%COMP%] {\n    max-width: 100%;\n    max-height: 92vh;\n    padding: 25px 20px;\n    border-radius: 16px;\n  }\n  .signup-popup[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n}\n.forgot-description[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n  color: #666;\n  font-size: 14px;\n  line-height: 1.6;\n}\n.back-login[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 12px;\n  padding: 10px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  color: #333;\n}\n.otp-section[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  width: 100%;\n}\n.otp-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin-bottom: 16px;\n}\n.otp-boxes[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  margin-bottom: 20px;\n}\n.otp-input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  max-width: 48px;\n  height: 48px;\n  text-align: center;\n  font-size: 20px;\n  font-weight: 600;\n  border: 1px solid #d5d9e2;\n  border-radius: 10px;\n  outline: none;\n  box-sizing: border-box;\n}\n.otp-input[_ngcontent-%COMP%]:focus {\n  border-color: #ffcc32;\n  box-shadow: 0 0 0 2px #ffcc3240;\n}\n.otp-resend-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: 12px;\n  gap: 8px;\n}\n.forgot-link-btn[_ngcontent-%COMP%], \n.otp-resend-btn[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  padding: 4px 2px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #0b3b60;\n  cursor: pointer;\n}\n.forgot-link-btn[_ngcontent-%COMP%]:hover, \n.otp-resend-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  text-decoration: underline;\n}\n.otp-resend-btn[_ngcontent-%COMP%]:disabled {\n  color: #94a3b8;\n  cursor: not-allowed;\n}\n.forgot-reset-fields[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 4px;\n}\n@media (min-width: 993px) {\n  .left[_ngcontent-%COMP%]   .photo-slider[_ngcontent-%COMP%] {\n    position: absolute !important;\n    left: 0 !important;\n    bottom: 0 !important;\n    width: 100% !important;\n    height: 60% !important;\n    overflow: hidden !important;\n    z-index: 2 !important;\n  }\n  .left[_ngcontent-%COMP%]   .photo-slider[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 100% !important;\n    height: 100% !important;\n    object-fit: cover !important;\n    object-position: center bottom !important;\n  }\n  .left[_ngcontent-%COMP%]   .yellow-curve[_ngcontent-%COMP%] {\n    position: absolute !important;\n    left: -5% !important;\n    bottom: -45px !important;\n    width: 110% !important;\n    height: 170px !important;\n    z-index: 3 !important;\n  }\n}\n@media (max-width: 992px) {\n  .left[_ngcontent-%COMP%]   .photo-slider[_ngcontent-%COMP%] {\n    position: relative !important;\n    width: 100% !important;\n    max-width: 440px !important;\n    height: 220px !important;\n    margin: 16px auto 0 !important;\n    overflow: hidden !important;\n    border-radius: 14px;\n    z-index: 2 !important;\n  }\n  .left[_ngcontent-%COMP%]   .photo-slider[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 100% !important;\n    height: 100% !important;\n    object-fit: contain !important;\n    object-position: center !important;\n  }\n  .left[_ngcontent-%COMP%]   .yellow-curve[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [FormsModule, CommonModule], template: `<div class="page">\r
\r
  \r
<!-- \u0BAE\u0B9E\u0BCD\u0B9A\u0BB3\u0BCD \u0BA8\u0BBF\u0BB1 \u0BAE\u0BC1\u0BB4\u0BC1 Header -->\r
<header class="site-header">\r
\r
  <div class="header-brand">\r
    <img src="/asset/logo.png" alt="Sanmarkkam Logo">\r
\r
    <div>\r
      <h1>Sanmarkkam<span>.org</span></h1>\r
      <p> \u2022Share &nbsp; \u2022 Support  &nbsp; \u2022 Build a Better Tomorrow</p>\r
    </div>\r
  </div>\r
\r
  <div class="header-badge">\r
    <img src="/asset/logo111.png" alt="Logo">\r
\r
    <div>\r
      <strong>Give With Love</strong> \r
      <hr>\r
      <strong>change A Life</strong>\r
    </div>\r
  </div>\r
\r
</header>\r
\r
  <!-- ================= LEFT SIDE (BRAND & HERO) ================= -->\r
  <div class="content-layout">\r
     <section class="left">\r
\r
    <!-- Decorative dots -->\r
    <div class="dots" aria-hidden="true">\r
      <i></i><i></i><i></i>\r
      <i></i><i></i><i></i>\r
      <i></i><i></i><i></i>\r
    </div>\r
    \r
\r
    <!-- Message Content -->\r
    <div class="message">\r
      <h2>\r
        Your Kindness<br>\r
        Creates <span>Change</span>\r
      </h2>\r
\r
      <div class="impact-tags">\r
        <span class="impact-tag"><b>\u2022</b> Together</span>\r
        <span class="impact-tag"><b>\u2022</b> support</span>\r
        <span class="impact-tag"><b>\u2022</b> Spread Hope</span>\r
        <span class="impact-tag"><b>\u2022</b> Your Gift</span>\r
      </div>\r
    </div>\r
\r
    <!-- Image Slider -->\r
    <div class="photo-slider">\r
      <div\r
        class="slides-track"\r
        [style.transform]="'translateX(-' + (currentSlide * 100) + '%)'">\r
        <div\r
          class="slide"\r
          *ngFor="let image of images; let i = index">\r
          <img\r
            [src]="image"\r
            alt="Helping person">\r
        </div>\r
      </div>\r
\r
      <div class="wave"></div>\r
\r
      <div class="slider-dots">\r
        <button\r
          *ngFor="let image of images; let i = index"\r
          type="button"\r
          [class.active]="currentSlide === i"\r
          (click)="goToSlide(i)"\r
          [attr.aria-label]="'Slide ' + (i + 1)">\r
        </button>\r
      </div>\r
    </div>\r
\r
  </section>\r
\r
  <!-- ================= RIGHT SIDE (AUTH FORM) ================= -->\r
  <section class="right">\r
\r
    <div class="right-container">\r
\r
      \r
\r
      <!-- Login Card -->\r
      <div class="card">\r
\r
        <div class="welcome">\r
          WELCOME BACK\r
        </div>\r
\r
        <h2>Sign In</h2>\r
\r
        <p class="desc">\r
          Enter your username and password to continue\r
        </p>\r
\r
        <form (ngSubmit)="loginUser()">\r
          <!-- Success Banner -->\r
          <div class="login-success-banner" *ngIf="successMessage">\r
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>\r
              <polyline points="22 4 12 14.01 9 11.01"></polyline>\r
            </svg>\r
            <span>{{ successMessage }}</span>\r
          </div>\r
\r
          <!-- Error Banner -->\r
          <div class="login-error-banner" *ngIf="errorMessage">\r
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
              <circle cx="12" cy="12" r="10"></circle>\r
              <line x1="12" y1="8" x2="12" y2="12"></line>\r
              <line x1="12" y1="16" x2="12.01" y2="16"></line>\r
            </svg>\r
            <span>{{ errorMessage }}</span>\r
          </div>\r
\r
          <!-- Username -->\r
          <div class="input-box">\r
            <label for="username">Username</label>\r
            <input\r
              id="username"\r
              name="username"\r
              type="text"\r
              [(ngModel)]="username"\r
              placeholder="Enter username"\r
              autocomplete="username"\r
              required>\r
          </div>\r
\r
          <!-- Password -->\r
          <div class="input-box">\r
            <label for="password">Password</label>\r
            <div class="password-wrapper">\r
              <input\r
                id="password"\r
                name="password"\r
                [type]="showPassword ? 'text' : 'password'"\r
                [(ngModel)]="password"\r
                placeholder="Enter password"\r
                autocomplete="current-password"\r
                required>\r
              <button\r
                class="eye"\r
                type="button"\r
                (click)="togglePassword()"\r
                aria-label="Show or hide password">\r
                <svg\r
                  *ngIf="!showPassword"\r
                  xmlns="http://www.w3.org/2000/svg"\r
                  width="19"\r
                  height="19"\r
                  viewBox="0 0 24 24"\r
                  fill="none"\r
                  stroke="currentColor"\r
                  stroke-width="1.8"\r
                  stroke-linecap="round"\r
                  stroke-linejoin="round">\r
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/>\r
                  <circle cx="12" cy="12" r="3"/>\r
                </svg>\r
                <svg\r
                  *ngIf="showPassword"\r
                  xmlns="http://www.w3.org/2000/svg"\r
                  width="19"\r
                  height="19"\r
                  viewBox="0 0 24 24"\r
                  fill="none"\r
                  stroke="currentColor"\r
                  stroke-width="1.8"\r
                  stroke-linecap="round"\r
                  stroke-linejoin="round">\r
                  <path d="M3 3l18 18"/>\r
                  <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.2 4.1"/>\r
                  <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.4 4-1"/>\r
                </svg>\r
              </button>\r
            </div>\r
          </div>\r
\r
          <!-- Options Row -->\r
          <div class="remember-row">\r
            <label class="remember-label">\r
              <input\r
                type="checkbox"\r
                name="rememberMe"\r
                [(ngModel)]="rememberMe">\r
              <span>Remember me</span>\r
            </label>\r
            \r
            <a href="#"\r
   class="forgot-link"\r
   (click)="openForgotPassword($event)">\r
  Forgot password?\r
</a>\r
          </div>\r
\r
          <!-- Login Button -->\r
          <button\r
            class="login"\r
            type="submit"\r
            [disabled]="isLoggingIn">\r
            {{ isLoggingIn ? 'Logging in...' : 'Login &nbsp; \u2192' }}\r
          </button>\r
\r
        </form>\r
\r
        <!-- Divider -->\r
        <div class="divider">\r
          <span></span>\r
          <div>OR</div>\r
          <span></span>\r
        </div>\r
\r
        <!-- Sign Up Link -->\r
<div class="signup-text">\r
  Don't have an account?\r
  <a href="#" (click)="openSignup($event)">Sign Up</a>\r
</div>\r
<br>\r
  \r
\r
        <!-- Footer -->\r
        \r
<div class="tamil-quote">\r
  <span class="lamp">\u{1FA94}</span>\r
  <p>"\u0B85\u0BB1\u0BBF\u0BB5\u0BC1 \u0BB5\u0BBF\u0BB3\u0B99\u0BCD\u0B95\u0BBF\u0BAF \u0B9C\u0BC0\u0BB5\u0BB0\u0BCD\u0B95\u0BB3\u0BC1\u0B95\u0BCD\u0B95\u0BC1<br>\r
  \u0B9C\u0BC0\u0BB5\u0B95\u0BBE\u0BB0\u0BC1\u0BA3\u0BCD\u0BAF\u0BAE\u0BC7 \u0B95\u0B9F\u0BB5\u0BC1\u0BB3\u0BCD \u0BB5\u0BB4\u0BBF\u0BAA\u0BBE\u0B9F\u0BC1"</p>\r
  <span class="lamp">\u{1FA94}</span>\r
</div>\r
\r
\r
      </div>\r
\r
    </div>\r
\r
  </section>\r
 \r
<!-- SIGNUP POPUP -->\r
<div class="modal-overlay"\r
     *ngIf="showSignup"\r
     (click)="closeSignup()">\r
\r
  <div class="signup-popup"\r
       (click)="$event.stopPropagation()">\r
\r
    <button\r
      type="button"\r
      class="close-btn"\r
      (click)="closeSignup()">\xD7</button>\r
\r
    <h2>{{ signupStep === 'otp' ? 'Verify Gmail / Email' : 'Create Account' }}</h2>\r
\r
    <!-- Signup Error Banner -->\r
    <div class="login-error-banner" *ngIf="signupError">\r
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
        <circle cx="12" cy="12" r="10"></circle>\r
        <line x1="12" y1="8" x2="12" y2="12"></line>\r
        <line x1="12" y1="16" x2="12.01" y2="16"></line>\r
      </svg>\r
      <span>{{ signupError }}</span>\r
    </div>\r
\r
    <!-- Signup Success Banner -->\r
    <div class="login-success-banner" *ngIf="signupMessage">\r
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>\r
        <polyline points="22 4 12 14.01 9 11.01"></polyline>\r
      </svg>\r
      <span>{{ signupMessage }}</span>\r
    </div>\r
\r
    <!-- SIGNUP STEP 1: ACCOUNT DETAILS -->\r
    <ng-container *ngIf="signupStep === 'form'">\r
      <!-- Full Name -->\r
      <label>Full Name</label>\r
      <input\r
        type="text"\r
        placeholder="Enter full name"\r
        name="fullName"\r
        [(ngModel)]="signupData.fullName">\r
\r
      <!-- Username -->\r
      <label>Username</label>\r
      <input\r
        type="text"\r
        placeholder="Enter username"\r
        name="username"\r
        [(ngModel)]="signupData.username">\r
\r
      <!-- Email -->\r
      <label>Email (Gmail)</label>\r
      <input\r
        type="email"\r
        placeholder="Enter email address"\r
        name="email"\r
        [(ngModel)]="signupData.email">\r
\r
      <!-- Mobile -->\r
      <label>Mobile Number</label>\r
      <input\r
        type="tel"\r
        placeholder="Enter mobile number"\r
        name="mobile"\r
        [(ngModel)]="signupData.mobile"\r
        maxlength="10">\r
\r
      <!-- Create Password -->\r
      <label>Create Password</label>\r
      <div class="password-field">\r
        <input\r
          [type]="showCreatePassword ? 'text' : 'password'"\r
          placeholder="Create password"\r
          name="createPassword"\r
          [(ngModel)]="signupData.createPassword">\r
\r
        <button\r
          type="button"\r
          class="password-eye"\r
          (click)="showCreatePassword = !showCreatePassword">\r
          <svg *ngIf="!showCreatePassword"\r
               viewBox="0 0 24 24" width="20" height="20"\r
               fill="none" stroke="currentColor"\r
               stroke-width="1.8">\r
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/>\r
            <circle cx="12" cy="12" r="3"/>\r
          </svg>\r
\r
          <svg *ngIf="showCreatePassword"\r
               viewBox="0 0 24 24" width="20" height="20"\r
               fill="none" stroke="currentColor"\r
               stroke-width="1.8">\r
            <path d="M3 3l18 18"/>\r
            <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.2 4.1"/>\r
            <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.4 4-1"/>\r
          </svg>\r
        </button>\r
      </div>\r
\r
      <!-- Confirm Password -->\r
      <label>Confirm Password</label>\r
      <div class="password-field">\r
        <input\r
          [type]="showConfirmPassword ? 'text' : 'password'"\r
          placeholder="Confirm password"\r
          name="confirmPassword"\r
          [(ngModel)]="signupData.confirmPassword">\r
\r
        <button\r
          type="button"\r
          class="password-eye"\r
          (click)="showConfirmPassword = !showConfirmPassword">\r
          <svg *ngIf="!showConfirmPassword"\r
               viewBox="0 0 24 24" width="20" height="20"\r
               fill="none" stroke="currentColor"\r
               stroke-width="1.8">\r
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/>\r
            <circle cx="12" cy="12" r="3"/>\r
          </svg>\r
\r
          <svg *ngIf="showConfirmPassword"\r
               viewBox="0 0 24 24" width="20" height="20"\r
               fill="none" stroke="currentColor"\r
               stroke-width="1.8">\r
            <path d="M3 3l18 18"/>\r
            <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.2 4.1"/>\r
            <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.4 4-1"/>\r
          </svg>\r
        </button>\r
      </div>\r
\r
      <button\r
        type="button"\r
        class="signup-submit"\r
        [disabled]="isSendingSignupOtp"\r
        (click)="sendSignupVerificationOtp()">\r
        {{ isSendingSignupOtp ? 'Sending OTP...' : 'Verify Email & Continue' }}\r
      </button>\r
    </ng-container>\r
\r
    <!-- SIGNUP STEP 2: EMAIL OTP VERIFICATION -->\r
    <div *ngIf="signupStep === 'otp'" class="otp-section">\r
      <p class="forgot-description">\r
        Enter the 6-digit verification OTP sent to <strong>{{ signupData.email }}</strong>.\r
      </p>\r
\r
      <div class="otp-boxes">\r
        <input\r
          *ngFor="let digit of signupOtp; let i = index; trackBy: trackByIndex"\r
          type="text"\r
          inputmode="numeric"\r
          autocomplete="one-time-code"\r
          [value]="signupOtp[i]"\r
          (focus)="onOtpFocus($event)"\r
          (input)="onOtpInput(i, $event, signupOtp)"\r
          (paste)="onOtpPaste(i, $event, signupOtp)"\r
          (keydown)="onOtpKeyDown(i, $event, signupOtp)"\r
          [name]="'signupOtp' + i"\r
          class="otp-input">\r
      </div>\r
\r
      <button\r
        type="button"\r
        class="signup-submit"\r
        [disabled]="isSigningUp"\r
        (click)="submitSignup()">\r
        {{ isSigningUp ? 'Verifying & Creating...' : 'Verify & Create Account' }}\r
      </button>\r
\r
      <div class="otp-resend-row">\r
        <button\r
          type="button"\r
          class="forgot-link-btn"\r
          (click)="backToSignupForm()">\r
          &#8592; Edit details\r
        </button>\r
\r
        <button\r
          type="button"\r
          class="otp-resend-btn"\r
          [disabled]="signupResendCooldown > 0 || isSendingSignupOtp"\r
          (click)="sendSignupVerificationOtp()">\r
          {{\r
            isSendingSignupOtp\r
              ? 'Sending...'\r
              : signupResendCooldown > 0\r
                ? 'Resend OTP (' + signupResendCooldown + 's)'\r
                : 'Resend OTP'\r
          }}\r
        </button>\r
      </div>\r
    </div>\r
\r
  </div>\r
</div>\r
\r
<!-- FORGOT PASSWORD POPUP -->\r
<div\r
  class="modal-overlay"\r
  *ngIf="showForgotPassword"\r
  (click)="closeForgotPassword()">\r
\r
  <div\r
    class="signup-popup forgot-popup"\r
    (click)="$event.stopPropagation()">\r
\r
    <button\r
      type="button"\r
      class="close-btn"\r
      (click)="closeForgotPassword()">\xD7</button>\r
\r
    <h2>{{ forgotStep === 'reset' ? 'Reset Password' : 'Forgot Password?' }}</h2>\r
\r
    <p class="forgot-description" *ngIf="forgotStep === 'email'">\r
      Enter your registered email to receive a 6-digit verification OTP.\r
    </p>\r
    <p class="forgot-description" *ngIf="forgotStep === 'otp'">\r
      Enter the 6-digit OTP sent to <strong>{{ forgotEmail }}</strong>.\r
    </p>\r
    <p class="forgot-description" *ngIf="forgotStep === 'reset'">\r
      Create a new password for <strong>{{ forgotEmail }}</strong>.\r
    </p>\r
\r
    <div class="login-error-banner" *ngIf="forgotError">\r
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
        <circle cx="12" cy="12" r="10"></circle>\r
        <line x1="12" y1="8" x2="12" y2="12"></line>\r
        <line x1="12" y1="16" x2="12.01" y2="16"></line>\r
      </svg>\r
      <span>{{ forgotError }}</span>\r
    </div>\r
\r
    <div class="login-success-banner" *ngIf="forgotMessage">\r
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\r
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>\r
        <polyline points="22 4 12 14.01 9 11.01"></polyline>\r
      </svg>\r
      <span>{{ forgotMessage }}</span>\r
    </div>\r
\r
    <!-- STEP 1: EMAIL INPUT -->\r
    <ng-container *ngIf="forgotStep === 'email'">\r
      <label>Registered Email</label>\r
      <input\r
        type="email"\r
        name="forgotEmail"\r
        [(ngModel)]="forgotEmail"\r
        placeholder="Enter your registered email">\r
\r
      <button\r
        type="button"\r
        class="signup-submit"\r
        [disabled]="isSendingOtp"\r
        (click)="sendForgotOtp()">\r
        {{ isSendingOtp ? 'Sending OTP...' : 'Send OTP' }}\r
      </button>\r
    </ng-container>\r
\r
    <!-- STEP 2: SIX OTP BOXES -->\r
    <div *ngIf="forgotStep === 'otp'" class="otp-section">\r
      <div class="otp-boxes">\r
        <input\r
          *ngFor="let digit of otp; let i = index; trackBy: trackByIndex"\r
          type="text"\r
          inputmode="numeric"\r
          autocomplete="one-time-code"\r
          [value]="otp[i]"\r
          (focus)="onOtpFocus($event)"\r
          (input)="onOtpInput(i, $event)"\r
          (paste)="onOtpPaste(i, $event)"\r
          (keydown)="onOtpKeyDown(i, $event)"\r
          [name]="'otp' + i"\r
          class="otp-input">\r
      </div>\r
\r
      <button\r
        type="button"\r
        class="signup-submit"\r
        [disabled]="isVerifyingOtp"\r
        (click)="verifyOtp()">\r
        {{ isVerifyingOtp ? 'Verifying...' : 'Verify OTP' }}\r
      </button>\r
\r
      <div class="otp-resend-row">\r
        <button\r
          type="button"\r
          class="forgot-link-btn"\r
          (click)="changeForgotEmail()">\r
          Change email\r
        </button>\r
\r
        <button\r
          type="button"\r
          class="otp-resend-btn"\r
          [disabled]="resendCooldown > 0 || isSendingOtp"\r
          (click)="sendForgotOtp()">\r
          {{\r
            isSendingOtp\r
              ? 'Sending...'\r
              : resendCooldown > 0\r
                ? 'Resend OTP (' + resendCooldown + 's)'\r
                : 'Resend OTP'\r
          }}\r
        </button>\r
      </div>\r
    </div>\r
\r
    <!-- STEP 3: RESET PASSWORD -->\r
    <div *ngIf="forgotStep === 'reset'" class="forgot-reset-fields">\r
      <label>New Password</label>\r
      <div class="password-field">\r
        <input\r
          [type]="showForgotNewPassword ? 'text' : 'password'"\r
          placeholder="At least 8 characters"\r
          name="forgotNewPassword"\r
          [(ngModel)]="forgotNewPassword">\r
        <button\r
          type="button"\r
          class="password-eye"\r
          (click)="showForgotNewPassword = !showForgotNewPassword">\r
          <svg *ngIf="!showForgotNewPassword" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">\r
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/>\r
            <circle cx="12" cy="12" r="3"/>\r
          </svg>\r
          <svg *ngIf="showForgotNewPassword" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">\r
            <path d="M3 3l18 18"/>\r
            <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.2 4.1"/>\r
            <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.4 4-1"/>\r
          </svg>\r
        </button>\r
      </div>\r
\r
      <label>Confirm New Password</label>\r
      <div class="password-field">\r
        <input\r
          [type]="showForgotConfirmPassword ? 'text' : 'password'"\r
          placeholder="Re-enter new password"\r
          name="forgotConfirmPassword"\r
          [(ngModel)]="forgotConfirmPassword">\r
        <button\r
          type="button"\r
          class="password-eye"\r
          (click)="showForgotConfirmPassword = !showForgotConfirmPassword">\r
          <svg *ngIf="!showForgotConfirmPassword" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">\r
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/>\r
            <circle cx="12" cy="12" r="3"/>\r
          </svg>\r
          <svg *ngIf="showForgotConfirmPassword" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">\r
            <path d="M3 3l18 18"/>\r
            <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.2 4.1"/>\r
            <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.4 4-1"/>\r
          </svg>\r
        </button>\r
      </div>\r
\r
      <button\r
        type="button"\r
        class="signup-submit"\r
        [disabled]="isResettingPassword"\r
        (click)="submitResetPassword()">\r
        {{ isResettingPassword ? 'Resetting...' : 'Reset Password' }}\r
      </button>\r
    </div>\r
\r
\r
    <button\r
      type="button"\r
      class="back-login"\r
      (click)="closeForgotPassword()">\r
      Back to Login\r
    </button>\r
\r
  </div>\r
</div>\r
\r
\r
</div>`, styles: ['/* src/app/pages/login/login.component.css */\n* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n:host {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n}\n.page {\n  width: 100%;\n  min-height: 100vh;\n  display: flex;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    Helvetica,\n    Arial,\n    sans-serif;\n  background: #ffffff;\n  color: #172033;\n}\n.left {\n  width: 52%;\n  min-height: 100vh;\n  position: relative;\n  padding: 44px 6.5%;\n  display: flex;\n  flex-direction: column;\n  background: #ffffff;\n  overflow: hidden;\n}\n.dots {\n  position: absolute;\n  top: 36px;\n  right: 40px;\n  display: grid;\n  grid-template-columns: repeat(3, 6px);\n  gap: 8px;\n  opacity: 0.35;\n  z-index: 5;\n  pointer-events: none;\n}\n.dots i {\n  display: block;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #f3b000;\n}\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  z-index: 10;\n  position: relative;\n}\n.logo {\n  width: 60px;\n  height: 60px;\n  flex-shrink: 0;\n  cursor: pointer;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.2s ease;\n}\n.logo:hover {\n  transform: scale(1.05);\n}\n.logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n}\n.brand-content {\n  flex: 1;\n  min-width: 0;\n}\n.brand-content h1 {\n  font-size: clamp(24px, 2.4vw, 32px);\n  font-weight: 750;\n  color: #14213d;\n  letter-spacing: -0.5px;\n  line-height: 1.2;\n}\n.brand-content h1 span {\n  color: #f3b000;\n}\n.brand-content p {\n  margin-top: 5px;\n  color: #687184;\n  font-size: 13px;\n  line-height: 1.4;\n  font-weight: 500;\n}\n.message {\n  position: relative;\n  width: 100%;\n  box-sizing: border-box;\n  padding: 12px 32px 16px 48px;\n  margin: 0;\n  text-align: left;\n  z-index: 2;\n}\n.message h2 {\n  margin: 0 0 10px;\n  padding: 0;\n  font-size: 36px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.5px;\n  color: #172B4D;\n}\n.message h2 span {\n  color: #F5A900;\n}\n.impact-tags {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 10px 18px;\n  margin: 0;\n  padding: 0;\n}\n.impact-tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin: 0;\n  padding: 0;\n  font-size: 13px;\n  line-height: 1.5;\n  white-space: nowrap;\n  color: #263858;\n}\n.impact-tag b {\n  color: #F5A900;\n  font-weight: 800;\n}\n.photo-slider {\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  width: 100%;\n  height: 56%;\n  overflow: hidden;\n  z-index: 2;\n}\n.slides-track {\n  display: flex;\n  width: 100%;\n  height: 100%;\n  transition: transform 0.85s cubic-bezier(0.25, 1, 0.5, 1);\n  will-change: transform;\n}\n.slide {\n  flex: 0 0 100%;\n  width: 100%;\n  height: 100%;\n  position: relative;\n  overflow: hidden;\n}\n.slide img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 35%;\n  display: block;\n}\n.wave {\n  position: absolute;\n  left: -5%;\n  bottom: -92%;\n  width: 110%;\n  height: 115%;\n  background: #ffd33d;\n  border-radius: 50%;\n  z-index: 5;\n  pointer-events: none;\n}\n.slider-dots {\n  position: absolute;\n  z-index: 10;\n  bottom: 16px;\n  left: 50%;\n  transform: translateX(-50%);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.slider-dots button {\n  width: 8px;\n  height: 8px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.85);\n  cursor: pointer;\n  transition: all 0.25s ease;\n}\n.slider-dots button.active {\n  width: 22px;\n  border-radius: 10px;\n  background: #14213d;\n}\n.right {\n  width: 48%;\n  min-height: 100vh;\n  padding: 40px 32px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  overflow-y: auto;\n  background:\n    radial-gradient(\n      circle at top left,\n      #fff8dc 0%,\n      transparent 55%),\n    #ffffff;\n}\n.right-container {\n  width: 100%;\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  margin: auto 0;\n}\n.logo-container {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 20px;\n  padding: 8px 14px;\n  background: #ffffff;\n  border: 1px solid #f2e9cb;\n  border-radius: 40px;\n  box-shadow: 0 4px 16px rgba(20, 33, 61, 0.05);\n}\n.company-logo {\n  width: 60px;\n  height: 60px;\n  object-fit: contain;\n  border-radius: 50%;\n  display: block;\n}\n.logo-text {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n}\n.logo-sub {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #7b8494;\n  line-height: 1.25;\n}\n.logo-main {\n  font-size: 14.5px;\n  font-weight: 750;\n  color: #14213d;\n  line-height: 1.25;\n}\n.card {\n  width: 100%;\n  background: #ffffff;\n  border: 1.5px solid #f2ece0;\n  border-radius: 20px;\n  padding: 34px 34px 28px;\n  box-shadow: 0 16px 45px rgba(20, 33, 61, 0.07), 0 2px 8px rgba(20, 33, 61, 0.03);\n}\n.welcome {\n  color: #d49b00;\n  font-size: 11px;\n  font-weight: 750;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n  margin-bottom: 4px;\n}\n.card h2 {\n  font-size: 28px;\n  font-weight: 800;\n  color: #14213d;\n  margin-bottom: 6px;\n  letter-spacing: -0.4px;\n}\n.desc {\n  color: #687184;\n  font-size: 13.5px;\n  line-height: 1.5;\n  margin-bottom: 22px;\n}\n.input-box {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  margin-bottom: 16px;\n}\n.input-box label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #2d3748;\n}\n.input-box input {\n  width: 100%;\n  height: 46px;\n  box-sizing: border-box;\n  padding: 0 14px;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 10px;\n  font-size: 14.5px;\n  color: #1a202c;\n  background: #ffffff;\n  outline: none;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.input-box input::placeholder {\n  color: #a0aec0;\n}\n.input-box input:focus {\n  border-color: #f0b600;\n  box-shadow: 0 0 0 3px rgba(240, 182, 0, 0.16);\n}\n.password-wrapper {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n.password-wrapper input {\n  padding-right: 44px;\n}\n.password-wrapper .eye {\n  position: absolute;\n  right: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  color: #718096;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 4px;\n  border-radius: 4px;\n  outline: none;\n  transition: color 0.15s ease;\n}\n.password-wrapper .eye:hover {\n  color: #14213d;\n}\n.password-wrapper .eye:focus-visible {\n  outline: 2px solid #f4b400;\n}\n.remember-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin: 4px 0 20px;\n}\n.remember-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  color: #4a5568;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.remember-label input[type=checkbox] {\n  width: 15px;\n  height: 15px;\n  accent-color: #f5b400;\n  cursor: pointer;\n  margin: 0;\n}\n.forgot-link {\n  color: #d49b00;\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: color 0.15s ease;\n}\n.forgot-link:hover {\n  color: #b58400;\n  text-decoration: underline;\n}\n.login {\n  width: 100%;\n  height: 48px;\n  border: none;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      90deg,\n      #F9E662,\n      #ffd83e);\n  font-size: 15px;\n  font-weight: 700;\n  color: #172033;\n  cursor: pointer;\n  box-shadow: 0 8px 20px rgba(238, 180, 0, 0.24);\n  transition:\n    transform 0.15s ease,\n    box-shadow 0.15s ease,\n    background 0.2s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n}\n.login:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 12px 24px rgba(238, 180, 0, 0.32);\n  background:\n    linear-gradient(\n      90deg,\n      #f5bc00,\n      #ffcf29);\n}\n.login:active {\n  transform: translateY(0);\n}\n.signup-text {\n  text-align: center;\n  margin-top: 10px;\n  color: #687184;\n  font-size: 13px;\n}\n.signup-text a {\n  color: #d49b00;\n  font-weight: 600;\n  text-decoration: none;\n  margin-left: 4px;\n}\n.signup-text a:hover {\n  text-decoration: underline;\n}\n.divider {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin: 18px 0 14px;\n  color: #a0aec0;\n  font-size: 11.5px;\n  font-weight: 600;\n}\n.divider span {\n  height: 1px;\n  background: #edf2f7;\n  flex: 1;\n}\n.footer {\n  text-align: center;\n  color: #8fa0b5;\n  font-size: 11.5px;\n  font-weight: 500;\n}\n.footer b {\n  color: #ffca28;\n  margin: 0 5px;\n}\n@media (max-width: 1050px) {\n  .page {\n    flex-direction: column;\n    min-height: 100vh;\n  }\n  .left {\n    width: 100%;\n    min-height: 480px;\n    height: 480px;\n    padding: 36px 5%;\n  }\n  .right {\n    width: 100%;\n    min-height: auto;\n    padding: 40px 24px 60px;\n  }\n  .right-container {\n    max-width: 440px;\n  }\n}\n@media (max-width: 600px) {\n  .left {\n    min-height: 420px;\n    height: 420px;\n    padding: 28px 20px;\n  }\n  .brand {\n    gap: 12px;\n  }\n  .logo {\n    width: 50px;\n    height: 50px;\n  }\n  .brand-content h1 {\n    font-size: 22px;\n  }\n  .brand-content p {\n    font-size: 11px;\n  }\n  .message {\n    margin-top: 24px;\n  }\n  .message h2 {\n    font-size: 26px;\n  }\n  .card {\n    padding: 26px 20px;\n    border-radius: 16px;\n  }\n  .card h2 {\n    font-size: 24px;\n  }\n  .right {\n    padding: 24px 16px 40px;\n  }\n}\n.login-error-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #fef2f2;\n  border: 1.5px solid #fca5a5;\n  color: #dc2626;\n  padding: 10px 14px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  font-size: 13.5px;\n  font-weight: 500;\n  animation: bannerFadeIn 0.25s ease-out;\n}\n.login-error-banner svg {\n  flex-shrink: 0;\n  stroke: #dc2626;\n}\n.login-success-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #f0fdf4;\n  border: 1.5px solid #86efac;\n  color: #15803d;\n  padding: 10px 14px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  font-size: 13.5px;\n  font-weight: 500;\n  animation: bannerFadeIn 0.25s ease-out;\n}\n.login-success-banner svg {\n  flex-shrink: 0;\n  stroke: #16a34a;\n}\n@keyframes bannerFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.tamil-quote {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  margin-top: 20px;\n  padding: -10px 10px;\n  width: 100%;\n  box-sizing: border-box;\n  background:\n    linear-gradient(\n      135deg,\n      #fff4bd 0%,\n      #ffffff 50%,\n      #ffdf55 100%);\n  border-radius: 12px;\n  border: 1px solid #ffe38a;\n}\n.tamil-quote p {\n  font-size: 16px;\n  font-weight: 700;\n  line-height: 1.5;\n  text-align: center;\n  color: #111827;\n  margin: 0;\n}\n.lamp {\n  font-size: 8px;\n  flex-shrink: 0;\n}\n.site-header {\n  width: 100%;\n  min-height: 80px;\n  padding: 12px 5%;\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  background: #F9E662;\n  color: #172B4D;\n  position: relative;\n  z-index: 10;\n}\n.header-brand {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-left: 0;\n}\n.header-brand img {\n  width: 52px;\n  height: 52px;\n  object-fit: contain;\n  flex-shrink: 0;\n}\n.header-brand h1 {\n  margin: 0;\n  font-size: clamp(22px, 2.5vw, 30px);\n  font-weight: 800;\n  color: #172B4D;\n  line-height: 1.15;\n}\n.header-brand h1 span {\n  color: #FFFFFF;\n}\n.header-brand p {\n  margin: 3px 0 0;\n  font-size: 13px;\n  color: #172B4D;\n}\n.header-badge {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 18px;\n  border-radius: 50px;\n  background: #FFFFFF;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  flex-shrink: 0;\n}\n.header-badge img {\n  width: 58px;\n  height: 58px;\n  object-fit: contain;\n}\n.header-badge div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.header-badge strong {\n  font-size: 13px;\n  color: #172B4D;\n  text-transform: capitalize;\n}\n.header-badge hr {\n  margin: 1px 0;\n  border: none;\n  border-top: 1px solid #e2e8f0;\n}\n.page {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  min-height: 100vh;\n  margin: 0;\n  padding: 0;\n  background: #ffffff;\n  box-sizing: border-box;\n}\n.content-layout {\n  display: grid;\n  grid-template-columns: 52% 48%;\n  align-items: center;\n  width: 100%;\n  flex: 1;\n  min-height: calc(100vh - 80px);\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}\n.content-layout .left {\n  position: relative;\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 540px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding: 40px 6% 30px;\n  box-sizing: border-box;\n  overflow: hidden;\n  background: #ffffff;\n}\n.content-layout .right {\n  position: relative;\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px 6%;\n  box-sizing: border-box;\n  background: #ffffff;\n}\n.right-container {\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 16px;\n  box-sizing: border-box;\n}\n.card {\n  width: 100%;\n  padding: 30px;\n  border-radius: 20px;\n  background: #ffffff;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);\n  border: 1px solid #f1f3f7;\n  box-sizing: border-box;\n}\n@media (max-width: 992px) {\n  .content-layout {\n    grid-template-columns: 1fr;\n    min-height: auto;\n  }\n  .content-layout .left {\n    min-height: 380px;\n    height: auto;\n    padding: 30px 24px 10px;\n  }\n  .content-layout .left .photo-slider {\n    position: relative !important;\n    height: 220px !important;\n    margin-top: 16px !important;\n    bottom: auto !important;\n  }\n  .content-layout .left .yellow-curve {\n    display: none !important;\n  }\n  .content-layout .right {\n    padding: 24px 20px 48px;\n    height: auto;\n  }\n}\n@media (max-width: 768px) {\n  .site-header {\n    padding: 10px 16px;\n    min-height: 68px;\n  }\n  .header-brand {\n    gap: 12px;\n  }\n  .header-brand img {\n    width: 44px;\n    height: 44px;\n  }\n  .header-brand h1 {\n    font-size: 21px;\n  }\n  .header-brand p {\n    font-size: 11.5px;\n  }\n  .header-badge {\n    padding: 6px 14px;\n  }\n  .header-badge img {\n    width: 32px;\n    height: 32px;\n  }\n  .header-badge strong {\n    font-size: 11.5px;\n  }\n  .card {\n    padding: 22px 18px;\n    border-radius: 16px;\n  }\n}\n@media (max-width: 520px) {\n  .site-header {\n    padding: 8px 14px;\n    min-height: 60px;\n  }\n  .header-badge {\n    display: none;\n  }\n  .header-brand h1 {\n    font-size: 19px;\n  }\n  .content-layout .left {\n    min-height: auto;\n    padding: 20px 16px 0;\n  }\n  .content-layout .left .message h2 {\n    font-size: 24px;\n  }\n  .content-layout .left .photo-slider {\n    height: 180px !important;\n  }\n  .content-layout .right {\n    padding: 16px 14px 36px;\n  }\n  .card {\n    padding: 18px 14px;\n    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);\n  }\n  .tamil-quote p {\n    font-size: 13px;\n  }\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 9999;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.6);\n  padding: 20px;\n}\n.signup-popup {\n  position: relative;\n  width: 100%;\n  max-width: 400px;\n  padding: 30px;\n  background: white;\n  border-radius: 18px;\n  box-sizing: border-box;\n}\n.signup-popup label {\n  display: block;\n  margin: 12px 0 5px;\n}\n.signup-popup input {\n  width: 100%;\n  height: 42px;\n  padding: 10px;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  box-sizing: border-box;\n}\n.close-btn {\n  position: absolute;\n  top: 8px;\n  right: 12px;\n  border: none;\n  background: none;\n  font-size: 26px;\n  cursor: pointer;\n}\n.signup-submit {\n  width: 100%;\n  margin-top: 20px;\n  padding: 12px;\n  border: none;\n  border-radius: 8px;\n  background: #ffd33d;\n  cursor: pointer;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 9999;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.60);\n  padding: 20px;\n  box-sizing: border-box;\n}\n.signup-popup {\n  position: relative;\n  width: 100%;\n  max-width: 440px;\n  max-height: 90vh;\n  overflow-y: auto;\n  padding: 30px;\n  background: #ffffff;\n  border-radius: 20px;\n  box-sizing: border-box;\n  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.20);\n}\n.signup-popup h2 {\n  margin: 0 0 20px;\n  color: #14213d;\n  font-size: 24px;\n  font-weight: 700;\n  text-align: left;\n}\n.signup-popup label {\n  display: block;\n  margin: 13px 0 6px;\n  color: #14213d;\n  font-size: 14px;\n  font-weight: 500;\n}\n.signup-popup input {\n  display: block;\n  width: 100%;\n  height: 43px;\n  padding: 10px;\n  border: 1px solid #d8dce5;\n  border-radius: 9px;\n  outline: none;\n  background: #ffffff;\n  color: #172033;\n  font-size: 14px;\n  box-sizing: border-box;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.signup-popup input:focus {\n  border-color: #ffc928;\n  box-shadow: 0 0 0 3px rgba(255, 201, 40, 0.18);\n}\n.password-field {\n  position: relative;\n  width: 100%;\n}\n.password-field input {\n  padding-right: 45px;\n}\n.password-eye {\n  position: absolute;\n  top: 50%;\n  right: 10px;\n  transform: translateY(-50%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 4px;\n  border: none;\n  background: transparent;\n  color: #30384a;\n  cursor: pointer;\n}\n.close-btn {\n  position: absolute;\n  top: 12px;\n  right: 15px;\n  width: 30px;\n  height: 30px;\n  border: none;\n  border-radius: 50%;\n  background: transparent;\n  color: #111827;\n  font-size: 25px;\n  line-height: 1;\n  cursor: pointer;\n}\n.close-btn:hover {\n  background: #f1f2f5;\n}\n.signup-submit {\n  width: 100%;\n  min-height: 44px;\n  margin-top: 22px;\n  padding: 12px;\n  border: none;\n  border-radius: 9px;\n  background: #ffd33d;\n  color: #171717;\n  font-size: 15px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s, transform 0.2s;\n}\n.signup-submit:hover {\n  background: #f5c21b;\n}\n.signup-submit:active {\n  transform: scale(0.98);\n}\n@media (max-width: 480px) {\n  .modal-overlay {\n    padding: 12px;\n  }\n  .signup-popup {\n    max-width: 100%;\n    max-height: 92vh;\n    padding: 25px 20px;\n    border-radius: 16px;\n  }\n  .signup-popup h2 {\n    font-size: 22px;\n  }\n}\n.forgot-description {\n  margin-bottom: 18px;\n  color: #666;\n  font-size: 14px;\n  line-height: 1.6;\n}\n.back-login {\n  width: 100%;\n  margin-top: 12px;\n  padding: 10px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  color: #333;\n}\n.otp-section {\n  margin-top: 20px;\n  width: 100%;\n}\n.otp-section p {\n  font-size: 14px;\n  margin-bottom: 16px;\n}\n.otp-boxes {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  margin-bottom: 20px;\n}\n.otp-input {\n  flex: 1;\n  min-width: 0;\n  max-width: 48px;\n  height: 48px;\n  text-align: center;\n  font-size: 20px;\n  font-weight: 600;\n  border: 1px solid #d5d9e2;\n  border-radius: 10px;\n  outline: none;\n  box-sizing: border-box;\n}\n.otp-input:focus {\n  border-color: #ffcc32;\n  box-shadow: 0 0 0 2px #ffcc3240;\n}\n.otp-resend-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: 12px;\n  gap: 8px;\n}\n.forgot-link-btn,\n.otp-resend-btn {\n  border: none;\n  background: transparent;\n  padding: 4px 2px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #0b3b60;\n  cursor: pointer;\n}\n.forgot-link-btn:hover,\n.otp-resend-btn:hover:not(:disabled) {\n  text-decoration: underline;\n}\n.otp-resend-btn:disabled {\n  color: #94a3b8;\n  cursor: not-allowed;\n}\n.forgot-reset-fields {\n  width: 100%;\n  margin-top: 4px;\n}\n@media (min-width: 993px) {\n  .left .photo-slider {\n    position: absolute !important;\n    left: 0 !important;\n    bottom: 0 !important;\n    width: 100% !important;\n    height: 60% !important;\n    overflow: hidden !important;\n    z-index: 2 !important;\n  }\n  .left .photo-slider img {\n    width: 100% !important;\n    height: 100% !important;\n    object-fit: cover !important;\n    object-position: center bottom !important;\n  }\n  .left .yellow-curve {\n    position: absolute !important;\n    left: -5% !important;\n    bottom: -45px !important;\n    width: 110% !important;\n    height: 170px !important;\n    z-index: 3 !important;\n  }\n}\n@media (max-width: 992px) {\n  .left .photo-slider {\n    position: relative !important;\n    width: 100% !important;\n    max-width: 440px !important;\n    height: 220px !important;\n    margin: 16px auto 0 !important;\n    overflow: hidden !important;\n    border-radius: 14px;\n    z-index: 2 !important;\n  }\n  .left .photo-slider img {\n    width: 100% !important;\n    height: 100% !important;\n    object-fit: contain !important;\n    object-position: center !important;\n  }\n  .left .yellow-curve {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */\n'] }]
  }], () => [{ type: Router }, { type: AuthService }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/pages/login/login.component.ts", lineNumber: 21 });
})();

// src/app/pages/profile/profile.ts
function ProfileComponent_div_0_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function ProfileComponent_div_0_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.backToProfile());
    });
    \u0275\u0275text(1, " \u2190 ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_0_ng_container_12_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("@", ctx_r1.currentUser?.username);
  }
}
function ProfileComponent_div_0_ng_container_12_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.adminBannerError, " ");
  }
}
function ProfileComponent_div_0_ng_container_12_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.adminBannerMessage, " ");
  }
}
function ProfileComponent_div_0_ng_container_12_button_13__svg_svg_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 36);
    \u0275\u0275element(1, "path", 37)(2, "path", 38);
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_0_ng_container_12_button_13_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1, "\xD7");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_0_ng_container_12_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function ProfileComponent_div_0_ng_container_12_button_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleInlineProfileEdit());
    });
    \u0275\u0275template(1, ProfileComponent_div_0_ng_container_12_button_13__svg_svg_1_Template, 3, 0, "svg", 34)(2, ProfileComponent_div_0_ng_container_12_button_13_span_2_Template, 2, 0, "span", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("title", ctx_r1.isEditingProfile ? "Cancel edit" : "Edit profile details");
    \u0275\u0275attribute("aria-label", ctx_r1.isEditingProfile ? "Cancel edit" : "Edit profile details");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isEditingProfile);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isEditingProfile);
  }
}
function ProfileComponent_div_0_ng_container_12_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.profileError);
  }
}
function ProfileComponent_div_0_ng_container_12_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.profileMessage);
  }
}
function ProfileComponent_div_0_ng_container_12_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 42)(2, "span", 43);
    \u0275\u0275text(3, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong", 44);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 42)(7, "span", 43);
    \u0275\u0275text(8, "Username");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "strong", 44);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 42)(12, "span", 43);
    \u0275\u0275text(13, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "strong", 44);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 42)(17, "span", 43);
    \u0275\u0275text(18, "Mobile Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "strong", 44);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 42)(22, "span", 43);
    \u0275\u0275text(23, "Role & Access");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "strong", 44);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.displayName);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.currentUser?.username || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.currentUser?.email || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.currentUser?.mobileNumber || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.roleLabel);
  }
}
function ProfileComponent_div_0_ng_container_12_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 45)(2, "div", 46)(3, "label", 47);
    \u0275\u0275text(4, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 48);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_div_0_ng_container_12_ng_container_17_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editFullName, $event) || (ctx_r1.editFullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 46)(7, "label", 49);
    \u0275\u0275text(8, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 50);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_div_0_ng_container_12_ng_container_17_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editEmail, $event) || (ctx_r1.editEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 46)(11, "label", 51);
    \u0275\u0275text(12, "Mobile Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 52);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_div_0_ng_container_12_ng_container_17_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editMobileNumber, $event) || (ctx_r1.editMobileNumber = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 53)(15, "button", 54);
    \u0275\u0275listener("click", function ProfileComponent_div_0_ng_container_12_ng_container_17_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancelInlineProfileEdit());
    });
    \u0275\u0275text(16, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 55);
    \u0275\u0275listener("click", function ProfileComponent_div_0_ng_container_12_ng_container_17_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveProfileSettings());
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editFullName);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editEmail);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editMobileNumber);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.savingProfile);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.savingProfile);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.savingProfile ? "Saving..." : "Save", " ");
  }
}
function ProfileComponent_div_0_ng_container_12_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "button", 57);
    \u0275\u0275listener("click", function ProfileComponent_div_0_ng_container_12_div_18_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goToSettingsPage());
    });
    \u0275\u0275elementStart(2, "span", 58)(3, "span", 59);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(4, "svg", 60);
    \u0275\u0275element(5, "circle", 61)(6, "path", 62);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "span", 63)(8, "strong");
    \u0275\u0275text(9, "Settings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small");
    \u0275\u0275text(11, "Manage users, roles & permissions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "span", 64);
    \u0275\u0275text(13, "\u203A");
    \u0275\u0275elementEnd()()();
  }
}
function ProfileComponent_div_0_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 18)(2, "div", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 20)(5, "h4");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, ProfileComponent_div_0_ng_container_12_p_7_Template, 2, 1, "p", 21);
    \u0275\u0275elementStart(8, "span", 22);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(10, ProfileComponent_div_0_ng_container_12_div_10_Template, 2, 1, "div", 23)(11, ProfileComponent_div_0_ng_container_12_div_11_Template, 2, 1, "div", 24);
    \u0275\u0275elementStart(12, "div", 25);
    \u0275\u0275template(13, ProfileComponent_div_0_ng_container_12_button_13_Template, 3, 4, "button", 26)(14, ProfileComponent_div_0_ng_container_12_div_14_Template, 2, 1, "div", 27)(15, ProfileComponent_div_0_ng_container_12_div_15_Template, 2, 1, "div", 28)(16, ProfileComponent_div_0_ng_container_12_ng_container_16_Template, 26, 5, "ng-container", 9)(17, ProfileComponent_div_0_ng_container_12_ng_container_17_Template, 19, 6, "ng-container", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, ProfileComponent_div_0_ng_container_12_div_18_Template, 14, 0, "div", 29);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.profileInitials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.displayName);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentUser?.username);
    \u0275\u0275advance();
    \u0275\u0275classProp("admin-pill", ctx_r1.isAdmin);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.roleLabel);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.adminBannerError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.adminBannerMessage);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.canEditProfile);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.profileError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.profileMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isEditingProfile);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isEditingProfile);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.canAccessSettings);
  }
}
function ProfileComponent_div_0_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66)(2, "p");
    \u0275\u0275text(3, "No settings configured yet.");
    \u0275\u0275elementEnd()()();
  }
}
function ProfileComponent_div_0_div_14_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.adminBannerError);
  }
}
function ProfileComponent_div_0_div_14_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.adminBannerMessage);
  }
}
function ProfileComponent_div_0_div_14_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 78);
    \u0275\u0275listener("click", function ProfileComponent_div_0_div_14_div_9_Template_button_click_6_listener() {
      const u_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleUserRole(u_r9));
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r9.fullName || u_r9.name || u_r9.username);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("@", u_r9.username, " \u2022 ", u_r9.email);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-admin", (u_r9.role || "user").toLowerCase() === "admin");
    \u0275\u0275property("disabled", ctx_r1.updatingUserId === u_r9.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.updatingUserId === u_r9.id ? "Saving..." : (u_r9.role || "user").toLowerCase() === "admin" ? "Admin" : "Make Admin", " ");
  }
}
function ProfileComponent_div_0_div_14_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 79);
    \u0275\u0275text(1, " No user accounts found. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_0_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275template(1, ProfileComponent_div_0_div_14_div_1_Template, 2, 1, "div", 67)(2, ProfileComponent_div_0_div_14_div_2_Template, 2, 1, "div", 68);
    \u0275\u0275elementStart(3, "div", 69)(4, "div", 70)(5, "h4");
    \u0275\u0275text(6, "User Access Management");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 71);
    \u0275\u0275listener("click", function ProfileComponent_div_0_div_14_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadAdminUsers());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, ProfileComponent_div_0_div_14_div_9_Template, 8, 7, "div", 72)(10, ProfileComponent_div_0_div_14_p_10_Template, 2, 0, "p", 73);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.adminBannerError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.adminBannerMessage);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.loadingUsers);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loadingUsers ? "Loading..." : "Refresh", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.usersList);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingUsers && ctx_r1.usersList.length === 0);
  }
}
function ProfileComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function ProfileComponent_div_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDrawer());
    });
    \u0275\u0275elementStart(1, "aside", 2);
    \u0275\u0275listener("click", function ProfileComponent_div_0_Template_aside_click_1_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(2, "div", 3)(3, "div", 4);
    \u0275\u0275template(4, ProfileComponent_div_0_button_4_Template, 2, 0, "button", 5);
    \u0275\u0275elementStart(5, "div", 6)(6, "span", 7);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h3");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "button", 8);
    \u0275\u0275listener("click", function ProfileComponent_div_0_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDrawer());
    });
    \u0275\u0275text(11, " \xD7 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, ProfileComponent_div_0_ng_container_12_Template, 19, 14, "ng-container", 9)(13, ProfileComponent_div_0_div_13_Template, 4, 0, "div", 10)(14, ProfileComponent_div_0_div_14_Template, 11, 6, "div", 10);
    \u0275\u0275elementStart(15, "div", 11)(16, "button", 12);
    \u0275\u0275listener("click", function ProfileComponent_div_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLogout());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(17, "svg", 13);
    \u0275\u0275element(18, "path", 14)(19, "polyline", 15)(20, "line", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275text(21, " Log out ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.drawerView !== "profile");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.isAdmin ? "Admin Account" : "Account");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.drawerTitle);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.drawerView === "profile");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.drawerView === "settings");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.drawerView === "admin");
  }
}
var ProfileComponent = class _ProfileComponent {
  constructor(router, authService, cdr) {
    this.router = router;
    this.authService = authService;
    this.cdr = cdr;
  }
  router;
  authService;
  cdr;
  isOpen = false;
  closed = new EventEmitter();
  userSub;
  currentUser = null;
  drawerView = "profile";
  // Inline profile edit state
  isEditingProfile = false;
  editFullName = "";
  editEmail = "";
  editMobileNumber = "";
  savingProfile = false;
  profileMessage = "";
  profileError = "";
  // Admin controls state
  adminBannerMessage = "";
  adminBannerError = "";
  usersList = [];
  loadingUsers = false;
  updatingUserId = "";
  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.userSub = this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
    });
  }
  ngOnChanges(changes) {
    if (changes["isOpen"]?.currentValue) {
      this.currentUser = this.authService.getCurrentUser();
      this.drawerView = "profile";
      this.isEditingProfile = false;
      this.resetStatusMessages();
    }
  }
  ngOnDestroy() {
    this.userSub?.unsubscribe();
  }
  get displayName() {
    return this.currentUser?.fullName || this.currentUser?.name || this.currentUser?.username || "LCC User";
  }
  get profileInitials() {
    const parts = this.displayName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0)
      return "U";
    if (parts.length === 1)
      return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  get isAdmin() {
    return (this.currentUser?.role || "user").toLowerCase() === "admin";
  }
  get canEditProfile() {
    return this.authService.hasModuleAccess("profile", "edit");
  }
  get canAccessSettings() {
    return this.authService.hasModuleAccess("settings", "view");
  }
  get roleLabel() {
    return this.authService.getRoleDisplayName(this.currentUser?.role);
  }
  get drawerTitle() {
    if (this.drawerView === "settings")
      return "Settings";
    if (this.drawerView === "admin")
      return "Admin Controls";
    return "Profile";
  }
  closeDrawer() {
    this.isEditingProfile = false;
    this.drawerView = "profile";
    this.closed.emit();
  }
  onEscapeKey() {
    if (this.isOpen) {
      this.closeDrawer();
    }
  }
  toggleInlineProfileEdit() {
    if (this.isEditingProfile) {
      this.cancelInlineProfileEdit();
      return;
    }
    this.editFullName = this.currentUser?.fullName || this.currentUser?.name || "";
    this.editEmail = this.currentUser?.email || "";
    this.editMobileNumber = this.currentUser?.mobileNumber || "";
    this.profileMessage = "";
    this.profileError = "";
    this.isEditingProfile = true;
  }
  cancelInlineProfileEdit() {
    this.isEditingProfile = false;
    this.profileError = "";
  }
  openSettings() {
    this.isEditingProfile = false;
    this.resetStatusMessages();
    this.drawerView = "settings";
  }
  openAdminControls() {
    this.isEditingProfile = false;
    this.resetStatusMessages();
    if (this.canAccessSettings) {
      this.closeDrawer();
      this.router.navigate(["/settings"]);
      return;
    }
    this.drawerView = "admin";
    this.loadAdminUsers();
  }
  goToSettingsPage() {
    this.closeDrawer();
    this.router.navigate(["/settings"]);
  }
  backToProfile() {
    this.isEditingProfile = false;
    this.drawerView = "profile";
    this.resetStatusMessages();
  }
  resetStatusMessages() {
    this.profileMessage = "";
    this.profileError = "";
    this.adminBannerMessage = "";
    this.adminBannerError = "";
  }
  loadAdminUsers() {
    this.loadingUsers = true;
    this.adminBannerError = "";
    this.cdr.markForCheck();
    this.authService.getAllUsers().pipe(finalize(() => {
      this.loadingUsers = false;
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    })).subscribe({
      next: (res) => {
        this.usersList = Array.isArray(res?.users) ? res.users : [];
      },
      error: (err) => {
        this.adminBannerError = err?.error?.message || "Failed to load registered accounts.";
      }
    });
  }
  toggleUserRole(target) {
    if (!target.id)
      return;
    const nextRole = (target.role || "user").toLowerCase() === "admin" ? "user" : "admin";
    this.updatingUserId = target.id;
    this.adminBannerError = "";
    this.adminBannerMessage = "";
    this.cdr.markForCheck();
    this.authService.updateUserRole(target.id, nextRole).pipe(finalize(() => {
      this.updatingUserId = "";
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    })).subscribe({
      next: (res) => {
        this.adminBannerMessage = res?.message || "User role updated.";
        this.usersList = this.usersList.map((u) => u.id === target.id ? __spreadProps(__spreadValues({}, u), { role: nextRole }) : u);
      },
      error: (err) => {
        this.adminBannerError = err?.error?.message || "Failed to update user role.";
      }
    });
  }
  saveProfileSettings() {
    this.profileMessage = "";
    this.profileError = "";
    const fullName = this.editFullName.trim();
    const email = this.editEmail.trim();
    const mobileNumber = this.editMobileNumber.trim();
    if (!fullName) {
      this.profileError = "Full name is required.";
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.profileError = "Please enter a valid email address.";
      return;
    }
    if (!mobileNumber || !/^\d{10,15}$/.test(mobileNumber)) {
      this.profileError = "Please enter a valid 10 to 15 digit mobile number.";
      return;
    }
    this.savingProfile = true;
    this.cdr.markForCheck();
    this.authService.updateProfile({ fullName, email, mobileNumber }).pipe(finalize(() => {
      this.savingProfile = false;
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    })).subscribe({
      next: (res) => {
        this.isEditingProfile = false;
        this.profileMessage = res?.message || "Profile updated successfully.";
      },
      error: (err) => {
        this.profileError = err?.error?.message || "Failed to update profile.";
      }
    });
  }
  onLogout() {
    this.closeDrawer();
    this.authService.logout();
    this.router.navigate(["/login"]);
  }
  static \u0275fac = function ProfileComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfileComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfileComponent, selectors: [["app-profile"]], hostBindings: function ProfileComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown.escape", function ProfileComponent_keydown_escape_HostBindingHandler() {
        return ctx.onEscapeKey();
      }, \u0275\u0275resolveDocument);
    }
  }, inputs: { isOpen: "isOpen" }, outputs: { closed: "closed" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [["class", "profile-drawer-backdrop", 3, "click", 4, "ngIf"], [1, "profile-drawer-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-label", "User Profile", 1, "profile-drawer", 3, "click"], [1, "profile-drawer-header"], [1, "profile-drawer-header-left"], ["type", "button", "class", "drawer-back-btn", "aria-label", "Back to profile", 3, "click", 4, "ngIf"], [1, "profile-drawer-title"], [1, "drawer-eyebrow"], ["type", "button", "aria-label", "Close profile panel", 1, "profile-close-btn", 3, "click"], [4, "ngIf"], ["class", "settings-body", 4, "ngIf"], [1, "profile-drawer-footer"], ["type", "button", 1, "drawer-logout-btn", 3, "click"], ["width", "17", "height", "17", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.1", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"], ["points", "16 17 21 12 16 7"], ["x1", "21", "y1", "12", "x2", "9", "y2", "12"], ["type", "button", "aria-label", "Back to profile", 1, "drawer-back-btn", 3, "click"], [1, "profile-hero"], [1, "profile-avatar-lg"], [1, "profile-hero-text"], ["class", "profile-handle", 4, "ngIf"], [1, "profile-role-pill"], ["class", "settings-alert error", "style", "margin: 12px 22px 0;", 4, "ngIf"], ["class", "settings-alert success", "style", "margin: 12px 22px 0;", 4, "ngIf"], [1, "profile-details-card"], ["type", "button", "class", "profile-edit-pencil-btn", 3, "title", "click", 4, "ngIf"], ["class", "settings-alert error", "style", "margin: 8px 0 6px;", 4, "ngIf"], ["class", "settings-alert success", "style", "margin: 8px 0 6px;", 4, "ngIf"], ["class", "profile-actions-list", 4, "ngIf"], [1, "profile-handle"], [1, "settings-alert", "error", 2, "margin", "12px 22px 0"], [1, "settings-alert", "success", 2, "margin", "12px 22px 0"], ["type", "button", 1, "profile-edit-pencil-btn", 3, "click", "title"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round", 4, "ngIf"], ["class", "cancel-x", 4, "ngIf"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M12 20h9"], ["d", "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"], [1, "cancel-x"], [1, "settings-alert", "error", 2, "margin", "8px 0 6px"], [1, "settings-alert", "success", 2, "margin", "8px 0 6px"], [1, "profile-detail-row"], [1, "detail-label"], [1, "detail-value"], [1, "inline-edit-fields"], [1, "settings-field"], ["for", "inlineFullName"], ["id", "inlineFullName", "type", "text", "placeholder", "Full Name", 3, "ngModelChange", "ngModel"], ["for", "inlineEmail"], ["id", "inlineEmail", "type", "email", "placeholder", "Email address", 3, "ngModelChange", "ngModel"], ["for", "inlineMobile"], ["id", "inlineMobile", "type", "text", "placeholder", "10-15 digit mobile number", 3, "ngModelChange", "ngModel"], [1, "inline-edit-actions"], ["type", "button", 1, "inline-cancel-btn", 3, "click", "disabled"], ["type", "button", 1, "inline-save-btn", 3, "click", "disabled"], [1, "profile-actions-list"], ["type", "button", 1, "drawer-settings-btn", 3, "click"], [1, "settings-btn-left"], [1, "settings-icon-wrap"], ["width", "17", "height", "17", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["cx", "12", "cy", "12", "r", "3"], ["d", "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"], [1, "settings-btn-text"], [1, "settings-arrow"], [1, "settings-body"], [1, "settings-empty-state"], ["class", "settings-alert error", 4, "ngIf"], ["class", "settings-alert success", 4, "ngIf"], [1, "settings-section-card"], [1, "admin-users-header"], ["type", "button", 1, "refresh-users-btn", 3, "click", "disabled"], ["class", "admin-user-item", 4, "ngFor", "ngForOf"], ["class", "empty-users-note", 4, "ngIf"], [1, "settings-alert", "error"], [1, "settings-alert", "success"], [1, "admin-user-item"], [1, "admin-user-meta"], ["type", "button", 1, "role-toggle-btn", 3, "click", "disabled"], [1, "empty-users-note"]], template: function ProfileComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, ProfileComponent_div_0_Template, 22, 6, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n.profile-drawer-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.38);\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n  z-index: 1500;\n  display: flex;\n  justify-content: flex-end;\n  animation: _ngcontent-%COMP%_fadeInBackdrop 0.2s ease forwards;\n}\n.profile-drawer[_ngcontent-%COMP%] {\n  width: min(370px, 92vw);\n  height: 100%;\n  background: #ffffff;\n  border-left: 1px solid #eceff4;\n  border-top: 5px solid #F9E662;\n  box-shadow: -12px 0 36px rgba(15, 23, 42, 0.16);\n  display: flex;\n  flex-direction: column;\n  overflow-y: auto;\n  animation: _ngcontent-%COMP%_slideInRight 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n.profile-drawer-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 22px 16px;\n  background:\n    linear-gradient(\n      180deg,\n      #fff8dc 0%,\n      #fffdf8 65%,\n      #ffffff 100%);\n  border-bottom: 1px solid #f0eee4;\n}\n.profile-drawer-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.drawer-back-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  color: #0b3b60;\n  font-size: 16px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.drawer-back-btn[_ngcontent-%COMP%]:hover {\n  background: #0b3b60;\n  color: #ffffff;\n  border-color: #0b3b60;\n}\n.profile-drawer-title[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.drawer-eyebrow[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #b47800;\n}\n.profile-drawer-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 750;\n  color: #0b3b60;\n}\n.profile-close-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  color: #475569;\n  font-size: 22px;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.profile-close-btn[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #0f172a;\n}\n.profile-hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 22px;\n  border-bottom: 1px solid #f1f5f9;\n}\n.profile-avatar-lg[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: #0b3b60;\n  color: #F9E662;\n  font-size: 22px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(11, 59, 96, 0.2);\n}\n.profile-hero-text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.profile-hero-text[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: #1e293b;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.profile-handle[_ngcontent-%COMP%] {\n  margin: 2px 0 8px;\n  font-size: 13px;\n  color: #64748b;\n  font-weight: 500;\n}\n.profile-role-pill[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: #fff4c7;\n  border: 1px solid #f2dfa0;\n  color: #8c6a00;\n  font-size: 11.5px;\n  font-weight: 700;\n}\n.profile-role-pill.admin-pill[_ngcontent-%COMP%] {\n  background: #0b3b60;\n  border-color: #0b3b60;\n  color: #F9E662;\n}\n.profile-details-card[_ngcontent-%COMP%] {\n  position: relative;\n  margin: 18px 22px;\n  padding: 6px 16px;\n  border-radius: 14px;\n  border: 1px solid #eef2f6;\n  background: #f8fafc;\n}\n.profile-edit-pencil-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  color: #0b3b60;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.18s ease;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);\n}\n.profile-edit-pencil-btn[_ngcontent-%COMP%]:hover {\n  background: #fff4c7;\n  border-color: #eab308;\n  color: #0b3b60;\n}\n.profile-edit-pencil-btn[_ngcontent-%COMP%]   .cancel-x[_ngcontent-%COMP%] {\n  font-size: 16px;\n  line-height: 1;\n  font-weight: 700;\n}\n.inline-edit-fields[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 28px 0 10px;\n}\n.inline-edit-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 4px;\n}\n.inline-cancel-btn[_ngcontent-%COMP%], \n.inline-save-btn[_ngcontent-%COMP%] {\n  padding: 7px 14px;\n  border-radius: 8px;\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.inline-cancel-btn[_ngcontent-%COMP%] {\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #475569;\n}\n.inline-cancel-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f1f5f9;\n}\n.inline-save-btn[_ngcontent-%COMP%] {\n  border: none;\n  background: #F9E662;\n  color: #0b3b60;\n}\n.inline-save-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f2da3d;\n}\n.inline-save-btn[_ngcontent-%COMP%]:disabled, \n.inline-cancel-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.profile-detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  padding: 12px 0;\n  border-bottom: 1px solid #e9eef5;\n}\n.profile-detail-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.profile-detail-row[_ngcontent-%COMP%]   .detail-label[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: #64748b;\n}\n.profile-detail-row[_ngcontent-%COMP%]   .detail-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: #1e293b;\n  word-break: break-word;\n}\n.profile-actions-list[_ngcontent-%COMP%] {\n  margin: 0 22px 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.drawer-settings-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px 14px;\n  border-radius: 14px;\n  border: 1px solid #e6ebf2;\n  background: #ffffff;\n  color: #1e293b;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  cursor: pointer;\n  transition: all 0.18s ease;\n  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);\n}\n.drawer-settings-btn[_ngcontent-%COMP%]:hover {\n  background: #fffdf4;\n  border-color: #f2d55c;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(180, 120, 0, 0.1);\n}\n.settings-btn-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-align: left;\n}\n.settings-icon-wrap[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  background: #fff4c7;\n  color: #9a6700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.settings-icon-wrap.admin-icon[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n  color: #0b3b60;\n}\n.settings-btn-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.settings-btn-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: #0b3b60;\n}\n.settings-btn-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #64748b;\n}\n.settings-arrow[_ngcontent-%COMP%] {\n  font-size: 20px;\n  line-height: 1;\n  color: #94a3b8;\n  font-weight: 600;\n}\n.settings-body[_ngcontent-%COMP%] {\n  padding: 18px 22px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.settings-empty-state[_ngcontent-%COMP%] {\n  padding: 28px 18px;\n  border-radius: 14px;\n  border: 1px dashed #cbd5e1;\n  background: #f8fafc;\n  text-align: center;\n}\n.settings-empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: #64748b;\n  font-weight: 500;\n}\n.settings-section-card[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 14px;\n  border: 1px solid #eef2f6;\n  background: #f8fafc;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.settings-section-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 700;\n  color: #0b3b60;\n}\n.settings-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.settings-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #475569;\n}\n.settings-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 9px 12px;\n  border-radius: 9px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #1e293b;\n  font-size: 13.5px;\n  font-family: inherit;\n  outline: none;\n  transition: border-color 0.18s ease, box-shadow 0.18s ease;\n}\n.settings-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #eab308;\n  box-shadow: 0 0 0 3px rgba(249, 230, 98, 0.35);\n}\n.settings-alert[_ngcontent-%COMP%] {\n  padding: 9px 11px;\n  border-radius: 9px;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.settings-alert.error[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #b91c1c;\n  border: 1px solid #fecaca;\n}\n.settings-alert.success[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #bbf7d0;\n}\n.admin-users-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.refresh-users-btn[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border-radius: 8px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #334155;\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.admin-user-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n}\n.admin-user-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.admin-user-meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #1e293b;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.admin-user-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #64748b;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.role-toggle-btn[_ngcontent-%COMP%] {\n  padding: 5px 10px;\n  border-radius: 999px;\n  border: 1px solid #cbd5e1;\n  background: #f8fafc;\n  color: #334155;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.role-toggle-btn.is-admin[_ngcontent-%COMP%] {\n  background: #0b3b60;\n  border-color: #0b3b60;\n  color: #F9E662;\n}\n.empty-users-note[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 12.5px;\n  color: #64748b;\n}\n.profile-drawer-footer[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 18px 22px 24px;\n  border-top: 1px solid #f1f5f9;\n}\n.drawer-logout-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px 16px;\n  border-radius: 12px;\n  border: 1px solid #fecaca;\n  background: #fef2f2;\n  color: #dc2626;\n  font-size: 14.5px;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.drawer-logout-btn[_ngcontent-%COMP%]:hover {\n  background: #dc2626;\n  color: #ffffff;\n  border-color: #dc2626;\n}\n@keyframes _ngcontent-%COMP%_slideInRight {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeInBackdrop {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=profile.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfileComponent, [{
    type: Component,
    args: [{ selector: "app-profile", standalone: true, imports: [CommonModule, FormsModule], template: `<!-- Side-Opening Profile Drawer -->
<div
  class="profile-drawer-backdrop"
  *ngIf="isOpen"
  (click)="closeDrawer()"
>
  <aside
    class="profile-drawer"
    role="dialog"
    aria-modal="true"
    aria-label="User Profile"
    (click)="$event.stopPropagation()"
  >
    <div class="profile-drawer-header">
      <div class="profile-drawer-header-left">
        <button
          *ngIf="drawerView !== 'profile'"
          type="button"
          class="drawer-back-btn"
          (click)="backToProfile()"
          aria-label="Back to profile"
        >
          &#8592;
        </button>
        <div class="profile-drawer-title">
          <span class="drawer-eyebrow">{{ isAdmin ? 'Admin Account' : 'Account' }}</span>
          <h3>{{ drawerTitle }}</h3>
        </div>
      </div>
      <button
        type="button"
        class="profile-close-btn"
        (click)="closeDrawer()"
        aria-label="Close profile panel"
      >
        &times;
      </button>
    </div>

    <!-- PROFILE VIEW -->
    <ng-container *ngIf="drawerView === 'profile'">
      <div class="profile-hero">
        <div class="profile-avatar-lg">{{ profileInitials }}</div>
        <div class="profile-hero-text">
          <h4>{{ displayName }}</h4>
          <p class="profile-handle" *ngIf="currentUser?.username">@{{ currentUser?.username }}</p>
          <span class="profile-role-pill" [class.admin-pill]="isAdmin">{{ roleLabel }}</span>
        </div>
      </div>

      <div class="settings-alert error" *ngIf="adminBannerError" style="margin: 12px 22px 0;">
        {{ adminBannerError }}
      </div>
      <div class="settings-alert success" *ngIf="adminBannerMessage" style="margin: 12px 22px 0;">
        {{ adminBannerMessage }}
      </div>

      <div class="profile-details-card">
        <button
          *ngIf="canEditProfile"
          type="button"
          class="profile-edit-pencil-btn"
          (click)="toggleInlineProfileEdit()"
          [title]="isEditingProfile ? 'Cancel edit' : 'Edit profile details'"
          [attr.aria-label]="isEditingProfile ? 'Cancel edit' : 'Edit profile details'"
        >
          <svg *ngIf="!isEditingProfile" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"></path>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
          </svg>
          <span *ngIf="isEditingProfile" class="cancel-x">&times;</span>
        </button>

        <div class="settings-alert error" *ngIf="profileError" style="margin: 8px 0 6px;">{{ profileError }}</div>
        <div class="settings-alert success" *ngIf="profileMessage" style="margin: 8px 0 6px;">{{ profileMessage }}</div>

        <ng-container *ngIf="!isEditingProfile">
          <div class="profile-detail-row">
            <span class="detail-label">Full Name</span>
            <strong class="detail-value">{{ displayName }}</strong>
          </div>
          <div class="profile-detail-row">
            <span class="detail-label">Username</span>
            <strong class="detail-value">{{ currentUser?.username || '\u2014' }}</strong>
          </div>
          <div class="profile-detail-row">
            <span class="detail-label">Email</span>
            <strong class="detail-value">{{ currentUser?.email || '\u2014' }}</strong>
          </div>
          <div class="profile-detail-row">
            <span class="detail-label">Mobile Number</span>
            <strong class="detail-value">{{ currentUser?.mobileNumber || '\u2014' }}</strong>
          </div>
          <div class="profile-detail-row">
            <span class="detail-label">Role &amp; Access</span>
            <strong class="detail-value">{{ roleLabel }}</strong>
          </div>
        </ng-container>

        <ng-container *ngIf="isEditingProfile">
          <div class="inline-edit-fields">
            <div class="settings-field">
              <label for="inlineFullName">Full Name</label>
              <input id="inlineFullName" type="text" [(ngModel)]="editFullName" placeholder="Full Name" />
            </div>

            <div class="settings-field">
              <label for="inlineEmail">Email</label>
              <input id="inlineEmail" type="email" [(ngModel)]="editEmail" placeholder="Email address" />
            </div>

            <div class="settings-field">
              <label for="inlineMobile">Mobile Number</label>
              <input id="inlineMobile" type="text" [(ngModel)]="editMobileNumber" placeholder="10-15 digit mobile number" />
            </div>

            <div class="inline-edit-actions">
              <button
                type="button"
                class="inline-cancel-btn"
                (click)="cancelInlineProfileEdit()"
                [disabled]="savingProfile"
              >
                Cancel
              </button>
              <button
                type="button"
                class="inline-save-btn"
                (click)="saveProfileSettings()"
                [disabled]="savingProfile"
              >
                {{ savingProfile ? 'Saving...' : 'Save' }}
              </button>
            </div>
          </div>
        </ng-container>
      </div>

      <div class="profile-actions-list" *ngIf="canAccessSettings">
        <button
          type="button"
          class="drawer-settings-btn"
          (click)="goToSettingsPage()"
        >
          <span class="settings-btn-left">
            <span class="settings-icon-wrap">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
            </span>
            <span class="settings-btn-text">
              <strong>Settings</strong>
              <small>Manage users, roles &amp; permissions</small>
            </span>
          </span>
          <span class="settings-arrow">&#8250;</span>
        </button>
      </div>
    </ng-container>

    <!-- SETTINGS VIEW (EMPTY) -->
    <div class="settings-body" *ngIf="drawerView === 'settings'">
      <div class="settings-empty-state">
        <p>No settings configured yet.</p>
      </div>
    </div>

    <!-- ADMIN CONTROLS VIEW -->
    <div class="settings-body" *ngIf="drawerView === 'admin'">
      <div class="settings-alert error" *ngIf="adminBannerError">{{ adminBannerError }}</div>
      <div class="settings-alert success" *ngIf="adminBannerMessage">{{ adminBannerMessage }}</div>

      <div class="settings-section-card">
        <div class="admin-users-header">
          <h4>User Access Management</h4>
          <button type="button" class="refresh-users-btn" (click)="loadAdminUsers()" [disabled]="loadingUsers">
            {{ loadingUsers ? 'Loading...' : 'Refresh' }}
          </button>
        </div>

        <div class="admin-user-item" *ngFor="let u of usersList">
          <div class="admin-user-meta">
            <strong>{{ u.fullName || u.name || u.username }}</strong>
            <small>@{{ u.username }} \u2022 {{ u.email }}</small>
          </div>
          <button
            type="button"
            class="role-toggle-btn"
            [class.is-admin]="(u.role || 'user').toLowerCase() === 'admin'"
            (click)="toggleUserRole(u)"
            [disabled]="updatingUserId === u.id"
          >
            {{
              updatingUserId === u.id
                ? 'Saving...'
                : (u.role || 'user').toLowerCase() === 'admin'
                  ? 'Admin'
                  : 'Make Admin'
            }}
          </button>
        </div>

        <p class="empty-users-note" *ngIf="!loadingUsers && usersList.length === 0">
          No user accounts found.
        </p>
      </div>
    </div>

    <div class="profile-drawer-footer">
      <button type="button" class="drawer-logout-btn" (click)="onLogout()">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          <polyline points="16 17 21 12 16 7"></polyline>
          <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
        Log out
      </button>
    </div>
  </aside>
</div>
`, styles: ["/* src/app/pages/profile/profile.css */\n.profile-drawer-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.38);\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n  z-index: 1500;\n  display: flex;\n  justify-content: flex-end;\n  animation: fadeInBackdrop 0.2s ease forwards;\n}\n.profile-drawer {\n  width: min(370px, 92vw);\n  height: 100%;\n  background: #ffffff;\n  border-left: 1px solid #eceff4;\n  border-top: 5px solid #F9E662;\n  box-shadow: -12px 0 36px rgba(15, 23, 42, 0.16);\n  display: flex;\n  flex-direction: column;\n  overflow-y: auto;\n  animation: slideInRight 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n.profile-drawer-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 22px 16px;\n  background:\n    linear-gradient(\n      180deg,\n      #fff8dc 0%,\n      #fffdf8 65%,\n      #ffffff 100%);\n  border-bottom: 1px solid #f0eee4;\n}\n.profile-drawer-header-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.drawer-back-btn {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  color: #0b3b60;\n  font-size: 16px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.drawer-back-btn:hover {\n  background: #0b3b60;\n  color: #ffffff;\n  border-color: #0b3b60;\n}\n.profile-drawer-title {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.drawer-eyebrow {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #b47800;\n}\n.profile-drawer-header h3 {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 750;\n  color: #0b3b60;\n}\n.profile-close-btn {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  color: #475569;\n  font-size: 22px;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.profile-close-btn:hover {\n  background: #f1f5f9;\n  color: #0f172a;\n}\n.profile-hero {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 22px;\n  border-bottom: 1px solid #f1f5f9;\n}\n.profile-avatar-lg {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: #0b3b60;\n  color: #F9E662;\n  font-size: 22px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(11, 59, 96, 0.2);\n}\n.profile-hero-text {\n  min-width: 0;\n}\n.profile-hero-text h4 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: #1e293b;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.profile-handle {\n  margin: 2px 0 8px;\n  font-size: 13px;\n  color: #64748b;\n  font-weight: 500;\n}\n.profile-role-pill {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: #fff4c7;\n  border: 1px solid #f2dfa0;\n  color: #8c6a00;\n  font-size: 11.5px;\n  font-weight: 700;\n}\n.profile-role-pill.admin-pill {\n  background: #0b3b60;\n  border-color: #0b3b60;\n  color: #F9E662;\n}\n.profile-details-card {\n  position: relative;\n  margin: 18px 22px;\n  padding: 6px 16px;\n  border-radius: 14px;\n  border: 1px solid #eef2f6;\n  background: #f8fafc;\n}\n.profile-edit-pencil-btn {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  color: #0b3b60;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.18s ease;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);\n}\n.profile-edit-pencil-btn:hover {\n  background: #fff4c7;\n  border-color: #eab308;\n  color: #0b3b60;\n}\n.profile-edit-pencil-btn .cancel-x {\n  font-size: 16px;\n  line-height: 1;\n  font-weight: 700;\n}\n.inline-edit-fields {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 28px 0 10px;\n}\n.inline-edit-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 4px;\n}\n.inline-cancel-btn,\n.inline-save-btn {\n  padding: 7px 14px;\n  border-radius: 8px;\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n.inline-cancel-btn {\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #475569;\n}\n.inline-cancel-btn:hover:not(:disabled) {\n  background: #f1f5f9;\n}\n.inline-save-btn {\n  border: none;\n  background: #F9E662;\n  color: #0b3b60;\n}\n.inline-save-btn:hover:not(:disabled) {\n  background: #f2da3d;\n}\n.inline-save-btn:disabled,\n.inline-cancel-btn:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.profile-detail-row {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  padding: 12px 0;\n  border-bottom: 1px solid #e9eef5;\n}\n.profile-detail-row:last-child {\n  border-bottom: none;\n}\n.profile-detail-row .detail-label {\n  font-size: 11.5px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: #64748b;\n}\n.profile-detail-row .detail-value {\n  font-size: 14px;\n  font-weight: 600;\n  color: #1e293b;\n  word-break: break-word;\n}\n.profile-actions-list {\n  margin: 0 22px 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.drawer-settings-btn {\n  width: 100%;\n  padding: 12px 14px;\n  border-radius: 14px;\n  border: 1px solid #e6ebf2;\n  background: #ffffff;\n  color: #1e293b;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  cursor: pointer;\n  transition: all 0.18s ease;\n  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);\n}\n.drawer-settings-btn:hover {\n  background: #fffdf4;\n  border-color: #f2d55c;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(180, 120, 0, 0.1);\n}\n.settings-btn-left {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-align: left;\n}\n.settings-icon-wrap {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  background: #fff4c7;\n  color: #9a6700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.settings-icon-wrap.admin-icon {\n  background: #e0f2fe;\n  color: #0b3b60;\n}\n.settings-btn-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.settings-btn-text strong {\n  font-size: 14px;\n  font-weight: 700;\n  color: #0b3b60;\n}\n.settings-btn-text small {\n  font-size: 11.5px;\n  color: #64748b;\n}\n.settings-arrow {\n  font-size: 20px;\n  line-height: 1;\n  color: #94a3b8;\n  font-weight: 600;\n}\n.settings-body {\n  padding: 18px 22px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.settings-empty-state {\n  padding: 28px 18px;\n  border-radius: 14px;\n  border: 1px dashed #cbd5e1;\n  background: #f8fafc;\n  text-align: center;\n}\n.settings-empty-state p {\n  margin: 0;\n  font-size: 13px;\n  color: #64748b;\n  font-weight: 500;\n}\n.settings-section-card {\n  padding: 16px;\n  border-radius: 14px;\n  border: 1px solid #eef2f6;\n  background: #f8fafc;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.settings-section-card h4 {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 700;\n  color: #0b3b60;\n}\n.settings-field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.settings-field label {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #475569;\n}\n.settings-field input {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 9px 12px;\n  border-radius: 9px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #1e293b;\n  font-size: 13.5px;\n  font-family: inherit;\n  outline: none;\n  transition: border-color 0.18s ease, box-shadow 0.18s ease;\n}\n.settings-field input:focus {\n  border-color: #eab308;\n  box-shadow: 0 0 0 3px rgba(249, 230, 98, 0.35);\n}\n.settings-alert {\n  padding: 9px 11px;\n  border-radius: 9px;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.settings-alert.error {\n  background: #fef2f2;\n  color: #b91c1c;\n  border: 1px solid #fecaca;\n}\n.settings-alert.success {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #bbf7d0;\n}\n.admin-users-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.refresh-users-btn {\n  padding: 4px 10px;\n  border-radius: 8px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  color: #334155;\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.admin-user-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n}\n.admin-user-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.admin-user-meta strong {\n  font-size: 13px;\n  color: #1e293b;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.admin-user-meta small {\n  font-size: 11px;\n  color: #64748b;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.role-toggle-btn {\n  padding: 5px 10px;\n  border-radius: 999px;\n  border: 1px solid #cbd5e1;\n  background: #f8fafc;\n  color: #334155;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.role-toggle-btn.is-admin {\n  background: #0b3b60;\n  border-color: #0b3b60;\n  color: #F9E662;\n}\n.empty-users-note {\n  margin: 4px 0 0;\n  font-size: 12.5px;\n  color: #64748b;\n}\n.profile-drawer-footer {\n  margin-top: auto;\n  padding: 18px 22px 24px;\n  border-top: 1px solid #f1f5f9;\n}\n.drawer-logout-btn {\n  width: 100%;\n  padding: 12px 16px;\n  border-radius: 12px;\n  border: 1px solid #fecaca;\n  background: #fef2f2;\n  color: #dc2626;\n  font-size: 14.5px;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.drawer-logout-btn:hover {\n  background: #dc2626;\n  color: #ffffff;\n  border-color: #dc2626;\n}\n@keyframes slideInRight {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@keyframes fadeInBackdrop {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=profile.css.map */\n"] }]
  }], () => [{ type: Router }, { type: AuthService }, { type: ChangeDetectorRef }], { isOpen: [{
    type: Input
  }], closed: [{
    type: Output
  }], onEscapeKey: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfileComponent, { className: "ProfileComponent", filePath: "src/app/pages/profile/profile.ts", lineNumber: 26 });
})();

// src/app/layout/sidebar/sidebar.ts
var _c0 = () => ({ exact: true });
function Sidebar_a_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 16);
    \u0275\u0275listener("click", function Sidebar_a_11_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMobileMenu());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r3.route)("routerLinkActiveOptions", \u0275\u0275pureFunction0(3, _c0));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r3.name, " ");
  }
}
function Sidebar_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function Sidebar_button_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openProfileDrawer());
    });
    \u0275\u0275elementStart(1, "span", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Profile");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.profileInitials);
  }
}
function Sidebar_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function Sidebar_button_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleProfileDrawer());
    });
    \u0275\u0275elementStart(1, "span", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 20);
    \u0275\u0275text(6, "\u25BE");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active-profile", ctx_r1.isProfileDrawerOpen);
    \u0275\u0275attribute("aria-expanded", ctx_r1.isProfileDrawerOpen);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.profileInitials);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("open", ctx_r1.isProfileDrawerOpen);
  }
}
var Sidebar = class _Sidebar {
  constructor(router, authService) {
    this.router = router;
    this.authService = authService;
  }
  router;
  authService;
  userSub;
  currentUser = null;
  isMobileMenuOpen = false;
  isProfileDrawerOpen = false;
  allMenuItems = [
    { name: "Dashboard", route: "/dashboard", module: "dashboard" },
    { name: "Products", route: "/products", module: "products" },
    { name: "LCC", route: "/lcc", module: "lcc" },
    { name: "Distribution", route: "/distribution", module: "distribution" },
    { name: "Reports", route: "/reports", module: "reports" }
  ];
  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.authService.refreshMe();
    this.userSub = this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
    });
  }
  ngOnDestroy() {
    this.userSub?.unsubscribe();
  }
  get menuItems() {
    return this.allMenuItems.filter((item) => this.authService.hasModuleAccess(item.module, "view"));
  }
  get canViewProfile() {
    return this.authService.hasModuleAccess("profile", "view");
  }
  get profileInitials() {
    const name = this.currentUser?.fullName || this.currentUser?.name || this.currentUser?.username || "U";
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0)
      return "U";
    if (parts.length === 1)
      return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }
  openProfileDrawer() {
    this.isMobileMenuOpen = false;
    this.isProfileDrawerOpen = true;
  }
  closeProfileDrawer() {
    this.isProfileDrawerOpen = false;
  }
  toggleProfileDrawer() {
    if (this.isProfileDrawerOpen) {
      this.closeProfileDrawer();
    } else {
      this.openProfileDrawer();
    }
  }
  goToDashboard(event) {
    if (event) {
      event.preventDefault();
    }
    this.router.navigate([this.authService.getDefaultAuthorizedRoute()]);
  }
  static \u0275fac = function Sidebar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Sidebar)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Sidebar, selectors: [["app-sidebar"]], decls: 20, vars: 13, consts: [[1, "sidebar", "top-navbar"], [1, "nav-container"], ["routerLink", "/dashboard", "title", "Go to Dashboard", 1, "brand", 3, "click"], [1, "brand-logo"], ["src", "images/LCC.jpeg", "alt", "LCC Warehouse Logo"], [1, "brand-text"], [1, "nav-links"], ["routerLinkActive", "active", "class", "nav-link", 3, "routerLink", "routerLinkActiveOptions", "click", 4, "ngFor", "ngForOf"], ["class", "nav-link profile-tab-btn mobile-profile-btn", "type", "button", 3, "click", 4, "ngIf"], [1, "nav-actions"], ["class", "nav-link profile-tab-btn desktop-profile-btn", "type", "button", "aria-label", "Open profile drawer", 3, "active-profile", "click", 4, "ngIf"], ["type", "button", "aria-label", "Toggle navigation menu", 1, "mobile-toggle-btn", 3, "click"], [1, "bar", "bar-1"], [1, "bar", "bar-2"], [1, "bar", "bar-3"], [3, "closed", "isOpen"], ["routerLinkActive", "active", 1, "nav-link", 3, "click", "routerLink", "routerLinkActiveOptions"], ["type", "button", 1, "nav-link", "profile-tab-btn", "mobile-profile-btn", 3, "click"], [1, "profile-avatar-sm"], ["type", "button", "aria-label", "Open profile drawer", 1, "nav-link", "profile-tab-btn", "desktop-profile-btn", 3, "click"], [1, "profile-chevron"]], template: function Sidebar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275listener("click", function Sidebar_Template_a_click_2_listener($event) {
        ctx.goToDashboard($event);
        return ctx.closeMobileMenu();
      });
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5)(6, "h2");
      \u0275\u0275text(7, "1:1:1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "WAREHOUSE");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "nav", 6);
      \u0275\u0275template(11, Sidebar_a_11_Template, 2, 4, "a", 7)(12, Sidebar_button_12_Template, 5, 1, "button", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 9);
      \u0275\u0275template(14, Sidebar_button_14_Template, 7, 6, "button", 10);
      \u0275\u0275elementStart(15, "button", 11);
      \u0275\u0275listener("click", function Sidebar_Template_button_click_15_listener() {
        return ctx.toggleMobileMenu();
      });
      \u0275\u0275element(16, "span", 12)(17, "span", 13)(18, "span", 14);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(19, "app-profile", 15);
      \u0275\u0275listener("closed", function Sidebar_Template_app_profile_closed_19_listener() {
        return ctx.closeProfileDrawer();
      });
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275classProp("mobile-open", ctx.isMobileMenuOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.menuItems);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canViewProfile);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.canViewProfile);
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-expanded", ctx.isMobileMenuOpen);
      \u0275\u0275advance();
      \u0275\u0275classProp("bar-1-open", ctx.isMobileMenuOpen);
      \u0275\u0275advance();
      \u0275\u0275classProp("bar-2-open", ctx.isMobileMenuOpen);
      \u0275\u0275advance();
      \u0275\u0275classProp("bar-3-open", ctx.isMobileMenuOpen);
      \u0275\u0275advance();
      \u0275\u0275property("isOpen", ctx.isProfileDrawerOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, RouterLink, RouterLinkActive, ProfileComponent], styles: ['\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.sidebar.top-navbar[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 120px;\n  background-color: #F9E662;\n  border-bottom: 2px solid #ecd548;\n  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.05);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-sizing: border-box;\n  position: sticky;\n  top: 0;\n  left: 0;\n  z-index: 1000;\n  padding: 22px 36px;\n}\n.nav-container[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 1440px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 32px;\n  box-sizing: border-box;\n}\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  flex-shrink: 0;\n  text-decoration: none;\n  transition: transform 0.18s ease, opacity 0.18s ease;\n}\n.brand[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  opacity: 0.92;\n}\n.brand[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.brand-logo[_ngcontent-%COMP%] {\n  width: 66px;\n  height: 66px;\n  border-radius: 50%;\n  background: #e30000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);\n  border: 2px solid #ffffff;\n}\n.brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.brand-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 27px;\n  font-weight: 800;\n  letter-spacing: 0.5px;\n  color: #0b3b60;\n  line-height: 1.1;\n}\n.brand-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 3px 0 0;\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: 2px;\n  color: #2c5282;\n}\n.nav-links[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 34px;\n  flex-wrap: wrap;\n  flex: 1;\n}\n.nav-link[_ngcontent-%COMP%] {\n  color: #0b3b60;\n  font-size: 18px;\n  font-weight: 600;\n  text-decoration: none;\n  background: transparent;\n  border: none;\n  padding: 6px 4px;\n  cursor: pointer;\n  letter-spacing: 0.2px;\n  position: relative;\n  transition: color 0.2s ease, transform 0.15s ease;\n  font-family: inherit;\n  display: inline-flex;\n  align-items: center;\n  white-space: nowrap;\n}\n.nav-link[_ngcontent-%COMP%]:hover {\n  color: #001f3f;\n  transform: translateY(-1px);\n}\n.nav-link.active[_ngcontent-%COMP%] {\n  color: #001a35;\n  font-weight: 750;\n}\n.nav-link.active[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  bottom: -6px;\n  left: 0;\n  width: 100%;\n  height: 3px;\n  background-color: #0b3b60;\n  border-radius: 2px;\n}\n.nav-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.profile-tab-btn[_ngcontent-%COMP%] {\n  color: #0b3b60;\n  font-size: 16.5px;\n  font-weight: 650;\n  padding: 6px 14px 6px 8px;\n  border-radius: 999px;\n  border: 1.5px solid rgba(11, 59, 96, 0.35);\n  background: rgba(255, 255, 255, 0.42);\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  transition: all 0.2s ease;\n}\n.profile-tab-btn[_ngcontent-%COMP%]:hover, \n.profile-tab-btn.active-profile[_ngcontent-%COMP%] {\n  background: #0b3b60;\n  color: #ffffff;\n  border-color: #0b3b60;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(11, 59, 96, 0.22);\n}\n.profile-avatar-sm[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background: #0b3b60;\n  color: #F9E662;\n  font-size: 12px;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  letter-spacing: 0.4px;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n}\n.profile-tab-btn[_ngcontent-%COMP%]:hover   .profile-avatar-sm[_ngcontent-%COMP%], \n.profile-tab-btn.active-profile[_ngcontent-%COMP%]   .profile-avatar-sm[_ngcontent-%COMP%] {\n  background: #F9E662;\n  color: #0b3b60;\n}\n.profile-chevron[_ngcontent-%COMP%] {\n  font-size: 12px;\n  opacity: 0.8;\n  transition: transform 0.2s ease;\n}\n.profile-chevron.open[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.mobile-profile-btn[_ngcontent-%COMP%] {\n  display: none;\n}\n.mobile-toggle-btn[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 5px;\n  width: 42px;\n  height: 42px;\n  background: rgba(255, 255, 255, 0.45);\n  border: 1.5px solid rgba(11, 59, 96, 0.35);\n  border-radius: 10px;\n  cursor: pointer;\n  padding: 0;\n  transition: all 0.2s ease;\n}\n.mobile-toggle-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.75);\n}\n.mobile-toggle-btn[_ngcontent-%COMP%]   .bar[_ngcontent-%COMP%] {\n  display: block;\n  width: 22px;\n  height: 2.5px;\n  background-color: #0b3b60;\n  border-radius: 2px;\n  transition: all 0.25s ease;\n}\n.bar-1-open[_ngcontent-%COMP%] {\n  transform: translateY(7.5px) rotate(45deg);\n}\n.bar-2-open[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.bar-3-open[_ngcontent-%COMP%] {\n  transform: translateY(-7.5px) rotate(-45deg);\n}\n@media (max-width: 1200px) {\n  .nav-links[_ngcontent-%COMP%] {\n    gap: 20px;\n  }\n  .nav-link[_ngcontent-%COMP%] {\n    font-size: 15.5px;\n  }\n}\n@media (max-width: 1024px) {\n  .sidebar.top-navbar[_ngcontent-%COMP%] {\n    min-height: 86px;\n    position: sticky;\n    top: 0;\n    padding: 14px 24px;\n  }\n  .nav-container[_ngcontent-%COMP%] {\n    position: relative;\n  }\n  .desktop-profile-btn[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .mobile-toggle-btn[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .mobile-profile-btn[_ngcontent-%COMP%] {\n    display: inline-flex;\n    justify-content: center;\n    width: 100%;\n    margin-top: 8px;\n    padding: 10px 14px;\n    background: rgba(255, 255, 255, 0.6);\n    color: #0b3b60;\n    border-color: rgba(11, 59, 96, 0.35);\n  }\n  .mobile-profile-btn[_ngcontent-%COMP%]:hover {\n    background: #0b3b60;\n    color: #ffffff;\n  }\n  .nav-links[_ngcontent-%COMP%] {\n    display: none;\n    position: absolute;\n    top: calc(100% + 12px);\n    left: -24px;\n    right: -24px;\n    background: #F9E662;\n    border-top: 1.5px solid rgba(0, 0, 0, 0.06);\n    border-bottom: 2px solid rgba(0, 0, 0, 0.08);\n    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.14);\n    flex-direction: column;\n    align-items: stretch;\n    padding: 18px 24px 22px;\n    gap: 12px;\n    z-index: 1001;\n  }\n  .nav-links.mobile-open[_ngcontent-%COMP%] {\n    display: flex;\n    animation: _ngcontent-%COMP%_slideDown 0.25s ease forwards;\n  }\n  .nav-link[_ngcontent-%COMP%] {\n    font-size: 17px;\n    padding: 10px 14px;\n    border-radius: 8px;\n    width: 100%;\n    min-height: 44px;\n    box-sizing: border-box;\n  }\n  .nav-link[_ngcontent-%COMP%]:hover {\n    background: rgba(255, 255, 255, 0.4);\n  }\n  .nav-link.active[_ngcontent-%COMP%] {\n    background: rgba(255, 255, 255, 0.6);\n  }\n  .nav-link.active[_ngcontent-%COMP%]::after {\n    display: none;\n  }\n}\n@media (max-width: 600px) {\n  .sidebar.top-navbar[_ngcontent-%COMP%] {\n    min-height: 72px;\n    padding: 12px 16px;\n  }\n  .brand[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .brand-logo[_ngcontent-%COMP%] {\n    width: 48px;\n    height: 48px;\n  }\n  .brand-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .brand-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 11.5px;\n    letter-spacing: 1.2px;\n  }\n  .mobile-toggle-btn[_ngcontent-%COMP%] {\n    width: 38px;\n    height: 38px;\n  }\n  .nav-links[_ngcontent-%COMP%] {\n    left: -16px;\n    right: -16px;\n    padding: 16px 18px 20px;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideDown {\n  from {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=sidebar.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Sidebar, [{
    type: Component,
    args: [{ selector: "app-sidebar", standalone: true, imports: [CommonModule, RouterLink, RouterLinkActive, ProfileComponent], template: '<header class="sidebar top-navbar">\n  <div class="nav-container">\n    <a\n      class="brand"\n      routerLink="/dashboard"\n      (click)="goToDashboard($event); closeMobileMenu()"\n      title="Go to Dashboard"\n    >\n      <div class="brand-logo">\n        <img src="images/LCC.jpeg" alt="LCC Warehouse Logo" />\n      </div>\n      <div class="brand-text">\n        <h2>1:1:1</h2>\n        <p>WAREHOUSE</p>\n        <!-- <p>The Joy of giving</p> -->\n      </div>\n    </a>\n\n    <!-- Navigation links (Desktop & Mobile Dropdown) -->\n    <nav class="nav-links" [class.mobile-open]="isMobileMenuOpen">\n      <a\n        *ngFor="let item of menuItems"\n        [routerLink]="item.route"\n        routerLinkActive="active"\n        [routerLinkActiveOptions]="{ exact: true }"\n        class="nav-link"\n        (click)="closeMobileMenu()"\n      >\n        {{ item.name }}\n      </a>\n      <button\n        *ngIf="canViewProfile"\n        class="nav-link profile-tab-btn mobile-profile-btn"\n        type="button"\n        (click)="openProfileDrawer()"\n      >\n        <span class="profile-avatar-sm">{{ profileInitials }}</span>\n        <span>Profile</span>\n      </button>\n    </nav>\n\n    <div class="nav-actions">\n      <button\n        *ngIf="canViewProfile"\n        class="nav-link profile-tab-btn desktop-profile-btn"\n        [class.active-profile]="isProfileDrawerOpen"\n        type="button"\n        (click)="toggleProfileDrawer()"\n        [attr.aria-expanded]="isProfileDrawerOpen"\n        aria-label="Open profile drawer"\n      >\n        <span class="profile-avatar-sm">{{ profileInitials }}</span>\n        <span>Profile</span>\n        <span class="profile-chevron" [class.open]="isProfileDrawerOpen">&#9662;</span>\n      </button>\n\n      <!-- Mobile Hamburger Toggle -->\n      <button\n        type="button"\n        class="mobile-toggle-btn"\n        (click)="toggleMobileMenu()"\n        [attr.aria-expanded]="isMobileMenuOpen"\n        aria-label="Toggle navigation menu"\n      >\n        <span class="bar bar-1" [class.bar-1-open]="isMobileMenuOpen"></span>\n        <span class="bar bar-2" [class.bar-2-open]="isMobileMenuOpen"></span>\n        <span class="bar bar-3" [class.bar-3-open]="isMobileMenuOpen"></span>\n      </button>\n    </div>\n  </div>\n</header>\n\n<app-profile\n  [isOpen]="isProfileDrawerOpen"\n  (closed)="closeProfileDrawer()"\n></app-profile>\n', styles: ['/* src/app/layout/sidebar/sidebar.css */\n:host {\n  display: block;\n  width: 100%;\n}\n.sidebar.top-navbar {\n  width: 100%;\n  min-height: 120px;\n  background-color: #F9E662;\n  border-bottom: 2px solid #ecd548;\n  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.05);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-sizing: border-box;\n  position: sticky;\n  top: 0;\n  left: 0;\n  z-index: 1000;\n  padding: 22px 36px;\n}\n.nav-container {\n  width: 100%;\n  max-width: 1440px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 32px;\n  box-sizing: border-box;\n}\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  flex-shrink: 0;\n  text-decoration: none;\n  transition: transform 0.18s ease, opacity 0.18s ease;\n}\n.brand:hover {\n  transform: translateY(-1px);\n  opacity: 0.92;\n}\n.brand:active {\n  transform: translateY(0);\n}\n.brand-logo {\n  width: 66px;\n  height: 66px;\n  border-radius: 50%;\n  background: #e30000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);\n  border: 2px solid #ffffff;\n}\n.brand-logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.brand-text h2 {\n  margin: 0;\n  font-size: 27px;\n  font-weight: 800;\n  letter-spacing: 0.5px;\n  color: #0b3b60;\n  line-height: 1.1;\n}\n.brand-text p {\n  margin: 3px 0 0;\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: 2px;\n  color: #2c5282;\n}\n.nav-links {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 34px;\n  flex-wrap: wrap;\n  flex: 1;\n}\n.nav-link {\n  color: #0b3b60;\n  font-size: 18px;\n  font-weight: 600;\n  text-decoration: none;\n  background: transparent;\n  border: none;\n  padding: 6px 4px;\n  cursor: pointer;\n  letter-spacing: 0.2px;\n  position: relative;\n  transition: color 0.2s ease, transform 0.15s ease;\n  font-family: inherit;\n  display: inline-flex;\n  align-items: center;\n  white-space: nowrap;\n}\n.nav-link:hover {\n  color: #001f3f;\n  transform: translateY(-1px);\n}\n.nav-link.active {\n  color: #001a35;\n  font-weight: 750;\n}\n.nav-link.active::after {\n  content: "";\n  position: absolute;\n  bottom: -6px;\n  left: 0;\n  width: 100%;\n  height: 3px;\n  background-color: #0b3b60;\n  border-radius: 2px;\n}\n.nav-actions {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.profile-tab-btn {\n  color: #0b3b60;\n  font-size: 16.5px;\n  font-weight: 650;\n  padding: 6px 14px 6px 8px;\n  border-radius: 999px;\n  border: 1.5px solid rgba(11, 59, 96, 0.35);\n  background: rgba(255, 255, 255, 0.42);\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  transition: all 0.2s ease;\n}\n.profile-tab-btn:hover,\n.profile-tab-btn.active-profile {\n  background: #0b3b60;\n  color: #ffffff;\n  border-color: #0b3b60;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(11, 59, 96, 0.22);\n}\n.profile-avatar-sm {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background: #0b3b60;\n  color: #F9E662;\n  font-size: 12px;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  letter-spacing: 0.4px;\n  flex-shrink: 0;\n  transition: all 0.2s ease;\n}\n.profile-tab-btn:hover .profile-avatar-sm,\n.profile-tab-btn.active-profile .profile-avatar-sm {\n  background: #F9E662;\n  color: #0b3b60;\n}\n.profile-chevron {\n  font-size: 12px;\n  opacity: 0.8;\n  transition: transform 0.2s ease;\n}\n.profile-chevron.open {\n  transform: rotate(180deg);\n}\n.mobile-profile-btn {\n  display: none;\n}\n.mobile-toggle-btn {\n  display: none;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 5px;\n  width: 42px;\n  height: 42px;\n  background: rgba(255, 255, 255, 0.45);\n  border: 1.5px solid rgba(11, 59, 96, 0.35);\n  border-radius: 10px;\n  cursor: pointer;\n  padding: 0;\n  transition: all 0.2s ease;\n}\n.mobile-toggle-btn:hover {\n  background: rgba(255, 255, 255, 0.75);\n}\n.mobile-toggle-btn .bar {\n  display: block;\n  width: 22px;\n  height: 2.5px;\n  background-color: #0b3b60;\n  border-radius: 2px;\n  transition: all 0.25s ease;\n}\n.bar-1-open {\n  transform: translateY(7.5px) rotate(45deg);\n}\n.bar-2-open {\n  opacity: 0;\n}\n.bar-3-open {\n  transform: translateY(-7.5px) rotate(-45deg);\n}\n@media (max-width: 1200px) {\n  .nav-links {\n    gap: 20px;\n  }\n  .nav-link {\n    font-size: 15.5px;\n  }\n}\n@media (max-width: 1024px) {\n  .sidebar.top-navbar {\n    min-height: 86px;\n    position: sticky;\n    top: 0;\n    padding: 14px 24px;\n  }\n  .nav-container {\n    position: relative;\n  }\n  .desktop-profile-btn {\n    display: none;\n  }\n  .mobile-toggle-btn {\n    display: flex;\n  }\n  .mobile-profile-btn {\n    display: inline-flex;\n    justify-content: center;\n    width: 100%;\n    margin-top: 8px;\n    padding: 10px 14px;\n    background: rgba(255, 255, 255, 0.6);\n    color: #0b3b60;\n    border-color: rgba(11, 59, 96, 0.35);\n  }\n  .mobile-profile-btn:hover {\n    background: #0b3b60;\n    color: #ffffff;\n  }\n  .nav-links {\n    display: none;\n    position: absolute;\n    top: calc(100% + 12px);\n    left: -24px;\n    right: -24px;\n    background: #F9E662;\n    border-top: 1.5px solid rgba(0, 0, 0, 0.06);\n    border-bottom: 2px solid rgba(0, 0, 0, 0.08);\n    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.14);\n    flex-direction: column;\n    align-items: stretch;\n    padding: 18px 24px 22px;\n    gap: 12px;\n    z-index: 1001;\n  }\n  .nav-links.mobile-open {\n    display: flex;\n    animation: slideDown 0.25s ease forwards;\n  }\n  .nav-link {\n    font-size: 17px;\n    padding: 10px 14px;\n    border-radius: 8px;\n    width: 100%;\n    min-height: 44px;\n    box-sizing: border-box;\n  }\n  .nav-link:hover {\n    background: rgba(255, 255, 255, 0.4);\n  }\n  .nav-link.active {\n    background: rgba(255, 255, 255, 0.6);\n  }\n  .nav-link.active::after {\n    display: none;\n  }\n}\n@media (max-width: 600px) {\n  .sidebar.top-navbar {\n    min-height: 72px;\n    padding: 12px 16px;\n  }\n  .brand {\n    gap: 12px;\n  }\n  .brand-logo {\n    width: 48px;\n    height: 48px;\n  }\n  .brand-text h2 {\n    font-size: 20px;\n  }\n  .brand-text p {\n    font-size: 11.5px;\n    letter-spacing: 1.2px;\n  }\n  .mobile-toggle-btn {\n    width: 38px;\n    height: 38px;\n  }\n  .nav-links {\n    left: -16px;\n    right: -16px;\n    padding: 16px 18px 20px;\n  }\n}\n@keyframes slideDown {\n  from {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=sidebar.css.map */\n'] }]
  }], () => [{ type: Router }, { type: AuthService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Sidebar, { className: "Sidebar", filePath: "src/app/layout/sidebar/sidebar.ts", lineNumber: 21 });
})();

// src/app/layout/main-layout/main-layout.ts
var MainLayout = class _MainLayout {
  static \u0275fac = function MainLayout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MainLayout)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MainLayout, selectors: [["app-main-layout"]], decls: 4, vars: 0, consts: [[1, "app-layout"], [1, "page-content"]], template: function MainLayout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-sidebar");
      \u0275\u0275elementStart(2, "main", 1);
      \u0275\u0275element(3, "router-outlet");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [Sidebar, RouterOutlet], styles: ["\n.app-layout[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  width: 100%;\n  background: #ffffff;\n  display: flex;\n  flex-direction: column;\n}\n.page-content[_ngcontent-%COMP%] {\n  margin-left: 0;\n  padding: 0;\n  min-height: 80vh;\n  min-width: 0;\n  width: 100%;\n  background: #ffffff;\n  flex: 1;\n}\n@media (max-width: 600px) {\n  .page-content[_ngcontent-%COMP%] {\n    margin-left: 0;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=main-layout.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MainLayout, [{
    type: Component,
    args: [{ selector: "app-main-layout", standalone: true, imports: [Sidebar, RouterOutlet], template: '<div class="app-layout">\r\n  <app-sidebar></app-sidebar>\r\n\r\n  <main class="page-content">\r\n    <router-outlet></router-outlet>\r\n  </main>\r\n</div>', styles: ["/* src/app/layout/main-layout/main-layout.css */\n.app-layout {\n  min-height: 100vh;\n  width: 100%;\n  background: #ffffff;\n  display: flex;\n  flex-direction: column;\n}\n.page-content {\n  margin-left: 0;\n  padding: 0;\n  min-height: 80vh;\n  min-width: 0;\n  width: 100%;\n  background: #ffffff;\n  flex: 1;\n}\n@media (max-width: 600px) {\n  .page-content {\n    margin-left: 0;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=main-layout.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MainLayout, { className: "MainLayout", filePath: "src/app/layout/main-layout/main-layout.ts", lineNumber: 12 });
})();

// src/app/guards/auth.guard.ts
var authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn()) {
    return true;
  }
  return router.createUrlTree(["/login"]);
};
var permissionGuard = (moduleKey) => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    if (!authService.isLoggedIn()) {
      return router.createUrlTree(["/login"]);
    }
    if (authService.hasModuleAccess(moduleKey, "view")) {
      return true;
    }
    return router.createUrlTree(["/access-denied"], {
      queryParams: { module: moduleKey }
    });
  };
};

// src/app/app.routes.ts
var routes = [
  // 1. Authentication routes (without sidebar)
  { path: "", redirectTo: "login", pathMatch: "full" },
  { path: "login", component: LoginComponent },
  // 2. Application routes (with sidebar + RBAC guards)
  {
    path: "",
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: "dashboard",
        canActivate: [permissionGuard("dashboard")],
        loadComponent: () => import("./chunk-6BYYYKTY.js").then((m) => m.Dashboard)
      },
      {
        path: "products",
        canActivate: [permissionGuard("products")],
        loadComponent: () => import("./chunk-FKM5APNF.js").then((m) => m.Products)
      },
      {
        path: "lcc",
        canActivate: [permissionGuard("lcc")],
        loadComponent: () => import("./chunk-KA4K4GY6.js").then((m) => m.LccComponent)
      },
      {
        path: "distribution",
        canActivate: [permissionGuard("distribution")],
        loadComponent: () => import("./chunk-UKX5WHYG.js").then((m) => m.Distribution)
      },
      {
        path: "reports",
        canActivate: [permissionGuard("reports")],
        loadComponent: () => import("./chunk-BHSVXGE7.js").then((m) => m.ReportsComponent)
      },
      {
        path: "settings",
        canActivate: [permissionGuard("settings")],
        loadComponent: () => import("./chunk-LB3UGRAN.js").then((m) => m.SettingsComponent)
      },
      {
        path: "access-denied",
        loadComponent: () => import("./chunk-3RSQ65JX.js").then((m) => m.AccessDeniedComponent)
      }
    ]
  },
  // 3. Fallback route (unknown URLs)
  { path: "**", redirectTo: "login" }
];

// src/app/interceptors/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();
  const isPublicAuthCall = req.url.includes("/api/auth/login") || req.url.includes("/api/auth/signup") || req.url.includes("/api/auth/forgot-password");
  const authReq = token && !isPublicAuthCall && !req.headers.has("Authorization") ? req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  }) : req;
  return next(authReq).pipe(
    catchError((err) => {
      if (!isPublicAuthCall) {
        if (err.status === 401) {
          authService.logout();
          if (!router.url.startsWith("/login")) {
            router.navigate(["/login"]);
          }
        } else if (err.status === 403 && String(err.error?.message || "").toLowerCase().includes("disabled")) {
          authService.logout();
          if (!router.url.startsWith("/login")) {
            router.navigate(["/login"]);
          }
        }
      }
      return throwError(() => err);
    })
  );
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};

// src/app/app.ts
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 1, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", standalone: true, imports: [RouterOutlet], template: "<router-outlet></router-outlet>" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 10 });
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
//# debugId=9edd88a9-a497-520b-9362-55baf37f07da
//# sourceMappingURL=main.js.map
