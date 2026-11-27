import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { finalize, timeout } from 'rxjs';
import { AuthService, SignupRequest } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit, OnDestroy {

  username = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  showForgotPassword = false;
  forgotStep: 'email' | 'otp' | 'reset' = 'email';
  forgotEmail = '';
  otp: string[] = ['', '', '', '', '', ''];
  resetToken = '';
  forgotNewPassword = '';
  forgotConfirmPassword = '';
  showForgotNewPassword = false;
  showForgotConfirmPassword = false;
  forgotError = '';
  forgotMessage = '';
  isSendingOtp = false;
  isVerifyingOtp = false;
  isResettingPassword = false;
  resendCooldown = 0;
  private resendTimer: ReturnType<typeof setInterval> | undefined;

  errorMessage = '';
  successMessage = '';
  signupError = '';
  isLoggingIn = false;
  showSignup = false;
  signupStep: 'form' | 'otp' = 'form';
  signupOtp: string[] = ['', '', '', '', '', ''];
  signupMessage = '';
  isSendingSignupOtp = false;
  signupResendCooldown = 0;
  private signupResendTimer: ReturnType<typeof setInterval> | undefined;
  signupData = {
    fullName: '',
    username: '',
    email: '',
    mobile: '',
    createPassword: '',
    confirmPassword: ''
  };

  showCreatePassword = false;
  showConfirmPassword = false;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  images = [
    '/asset/helping-person1.png',
    '/asset/helping-person2.png',
    '/asset/helping-person3.png'
  ];

  currentSlide = 0;
  private sliderInterval: ReturnType<typeof setInterval> | undefined;
  isSigningUp = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.startSliderTimer();
  }

  // Existing auth & slider logic
  private startSliderTimer(): void {
    this.sliderInterval = setInterval(() => {
      this.currentSlide++;
      if (this.currentSlide >= this.images.length) {
        this.currentSlide = 0;
      }
      this.cdr.markForCheck();
    }, 5000);
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    if (this.sliderInterval) {
      clearInterval(this.sliderInterval);
    }
    this.startSliderTimer();
  }


  openSignup(event: Event): void {
    event.preventDefault();
    this.successMessage = '';
    this.errorMessage = '';
    this.signupError = '';
    this.signupMessage = '';
    this.signupStep = 'form';
    this.signupOtp = ['', '', '', '', '', ''];
    this.stopSignupResendTimer();
    this.showSignup = true;
  }

  closeSignup(): void {
    this.showSignup = false;
    this.signupError = '';
    this.signupMessage = '';
    this.signupStep = 'form';
    this.signupOtp = ['', '', '', '', '', ''];
    this.stopSignupResendTimer();
  }

  private startSignupResendTimer(): void {
    this.stopSignupResendTimer();
    this.signupResendCooldown = 30;
    this.signupResendTimer = setInterval(() => {
      this.signupResendCooldown = Math.max(0, this.signupResendCooldown - 1);
      if (this.signupResendCooldown === 0) {
        this.stopSignupResendTimer();
      }
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    }, 1000);
  }

  private stopSignupResendTimer(): void {
    if (this.signupResendTimer) {
      clearInterval(this.signupResendTimer);
      this.signupResendTimer = undefined;
    }
    this.signupResendCooldown = 0;
  }

  backToSignupForm(): void {
    this.signupStep = 'form';
    this.signupOtp = ['', '', '', '', '', ''];
    this.signupError = '';
    this.signupMessage = '';
    this.stopSignupResendTimer();
  }

  openForgotPassword(event: Event): void {
    event.preventDefault();
    this.showSignup = false;
    this.showForgotPassword = true;
    this.forgotStep = 'email';
    this.forgotEmail = '';
    this.otp = ['', '', '', '', '', ''];
    this.resetToken = '';
    this.forgotNewPassword = '';
    this.forgotConfirmPassword = '';
    this.showForgotNewPassword = false;
    this.showForgotConfirmPassword = false;
    this.forgotError = '';
    this.forgotMessage = '';
    this.stopResendTimer();
  }

  closeForgotPassword(): void {
    this.showForgotPassword = false;
    this.forgotError = '';
    this.forgotMessage = '';
    this.stopResendTimer();
  }

  private startResendTimer(): void {
    this.stopResendTimer();
    this.resendCooldown = 30;
    this.resendTimer = setInterval(() => {
      this.resendCooldown = Math.max(0, this.resendCooldown - 1);
      if (this.resendCooldown === 0) {
        this.stopResendTimer();
      }
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    }, 1000);
  }

  private stopResendTimer(): void {
    if (this.resendTimer) {
      clearInterval(this.resendTimer);
      this.resendTimer = undefined;
    }
    this.resendCooldown = 0;
  }

  changeForgotEmail(): void {
    this.forgotStep = 'email';
    this.otp = ['', '', '', '', '', ''];
    this.forgotError = '';
    this.forgotMessage = '';
    this.stopResendTimer();
  }

  sendForgotOtp(): void {
    this.forgotError = '';
    this.forgotMessage = '';
    const email = this.forgotEmail.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.forgotError = 'Please enter a valid registered email address.';
      this.cdr.detectChanges();
      return;
    }

    this.isSendingOtp = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();

    this.authService
      .sendForgotPasswordOtp(email)
      .pipe(
        timeout(20000),
        finalize(() => {
          this.isSendingOtp = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          this.forgotEmail = email;
          this.forgotStep = 'otp';
          this.otp = ['', '', '', '', '', ''];
          this.forgotMessage = res?.message || `OTP sent to ${email}`;
          this.startResendTimer();
        },
        error: (err) => {
          this.forgotError =
            err?.name === 'TimeoutError'
              ? 'Request timed out while sending OTP. Please check your internet connection and backend server.'
              : err?.error?.message ||
                (err?.status === 0
                  ? 'Cannot reach backend server. Please verify port 5000 is running.'
                  : 'Failed to send OTP. Please try again.');
        }
      });
  }

  trackByIndex(index: number): number {
    return index;
  }

  onOtpFocus(event: FocusEvent): void {
    const input = event.target as HTMLInputElement;
    input?.select();
  }

  onOtpPaste(index: number, event: ClipboardEvent, targetOtp: string[] = this.otp): void {
    event.preventDefault();
    const pasted = (event.clipboardData?.getData('text') || '').replace(/[^0-9]/g, '');
    if (!pasted) return;

    const input = event.target as HTMLInputElement;
    const boxes = input.parentElement?.querySelectorAll('input');

    for (let offset = 0; offset < pasted.length && index + offset < 6; offset++) {
      targetOtp[index + offset] = pasted[offset];
      if (boxes && boxes[index + offset]) {
        (boxes[index + offset] as HTMLInputElement).value = pasted[offset];
      }
    }

    const focusIdx = Math.min(5, index + pasted.length - 1);
    const nextEmpty = Math.min(5, index + pasted.length);
    const targetFocus = boxes && boxes[nextEmpty] && !targetOtp[nextEmpty] ? nextEmpty : focusIdx;
    if (boxes && boxes[targetFocus]) {
      (boxes[targetFocus] as HTMLInputElement).focus();
    }
  }

  onOtpInput(index: number, event: Event, targetOtp: string[] = this.otp): void {
    const input = event.target as HTMLInputElement;
    const cleaned = (input.value || '').replace(/[^0-9]/g, '');

    if (cleaned.length > 2) {
      // Browser autofill / multi-character paste fallback
      const boxes = input.parentElement?.querySelectorAll('input');
      for (let offset = 0; offset < cleaned.length && index + offset < 6; offset++) {
        targetOtp[index + offset] = cleaned[offset];
        if (boxes && boxes[index + offset]) {
          (boxes[index + offset] as HTMLInputElement).value = cleaned[offset];
        }
      }
      const nextIndex = Math.min(5, index + cleaned.length);
      if (boxes && boxes[nextIndex]) {
        (boxes[nextIndex] as HTMLInputElement).focus();
      }
      return;
    }

    const digit = cleaned.length > 1 ? cleaned.slice(-1) : cleaned;
    targetOtp[index] = digit;
    input.value = digit;

    if (digit && index < 5) {
      const nextEl = input.nextElementSibling as HTMLInputElement | null;
      nextEl?.focus();
    }
  }

  onOtpKeyDown(index: number, event: KeyboardEvent, targetOtp: string[] = this.otp): void {
    const input = event.target as HTMLInputElement;
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      const prevEl = input.previousElementSibling as HTMLInputElement | null;
      prevEl?.focus();
      return;
    }
    if (event.key === 'ArrowRight' && index < 5) {
      event.preventDefault();
      const nextEl = input.nextElementSibling as HTMLInputElement | null;
      nextEl?.focus();
      return;
    }
    if (event.key === 'Backspace') {
      if (targetOtp[index]) {
        targetOtp[index] = '';
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        const prevEl = input.previousElementSibling as HTMLInputElement | null;
        if (prevEl) {
          targetOtp[index - 1] = '';
          prevEl.value = '';
          prevEl.focus();
          event.preventDefault();
        }
      }
    }
  }

  verifyOtp(): void {
    this.forgotError = '';
    this.forgotMessage = '';
    const enteredOtp = this.otp.join('');

    if (!/^\d{6}$/.test(enteredOtp)) {
      this.forgotError = 'Please enter the 6-digit OTP sent to your email.';
      this.cdr.detectChanges();
      return;
    }

    this.isVerifyingOtp = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();

    this.authService
      .verifyForgotPasswordOtp(this.forgotEmail.trim().toLowerCase(), enteredOtp)
      .pipe(
        timeout(15000),
        finalize(() => {
          this.isVerifyingOtp = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          this.resetToken = res?.resetToken || '';
          this.forgotStep = 'reset';
          this.forgotMessage =
            res?.message || 'OTP verified. Please enter your new password.';
          this.stopResendTimer();
        },
        error: (err) => {
          this.forgotError =
            err?.name === 'TimeoutError'
              ? 'Verification timed out. Please try again.'
              : err?.error?.message || 'Invalid or expired OTP.';
        }
      });
  }

  submitResetPassword(): void {
    this.forgotError = '';
    this.forgotMessage = '';

    if (this.forgotNewPassword.length < 8) {
      this.forgotError = 'New password must contain at least 8 characters.';
      this.cdr.detectChanges();
      return;
    }
    if (this.forgotNewPassword !== this.forgotConfirmPassword) {
      this.forgotError = 'Passwords do not match.';
      this.cdr.detectChanges();
      return;
    }

    this.isResettingPassword = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();

    this.authService
      .resetPasswordWithOtp({
        email: this.forgotEmail.trim().toLowerCase(),
        resetToken: this.resetToken,
        newPassword: this.forgotNewPassword,
        confirmPassword: this.forgotConfirmPassword
      })
      .pipe(
        timeout(15000),
        finalize(() => {
          this.isResettingPassword = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          if (res?.username) {
            this.username = res.username;
          }
          this.password = '';
          this.errorMessage = '';
          this.successMessage =
            res?.message || 'Password reset successfully! Please log in.';
          this.closeForgotPassword();
        },
        error: (err) => {
          this.forgotError =
            err?.name === 'TimeoutError'
              ? 'Reset timed out. Please try again.'
              : err?.error?.message || 'Failed to reset password. Please try again.';
        }
      });
  }

  private buildValidatedSignupPayload(): SignupRequest | null {
    if (
      !this.signupData.fullName.trim() ||
      !this.signupData.username.trim() ||
      !this.signupData.email.trim() ||
      !this.signupData.mobile.trim() ||
      !this.signupData.createPassword ||
      !this.signupData.confirmPassword
    ) {
      this.signupError = 'Please fill all fields';
      this.cdr.detectChanges();
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.signupData.email.trim())) {
      this.signupError = 'Please enter a valid Gmail / email address';
      this.cdr.detectChanges();
      return null;
    }

    if (!/^\d{10,15}$/.test(this.signupData.mobile.trim())) {
      this.signupError = 'Enter a valid 10-digit mobile number';
      this.cdr.detectChanges();
      return null;
    }

    if (this.signupData.createPassword.length < 8) {
      this.signupError = 'Password must contain at least 8 characters';
      this.cdr.detectChanges();
      return null;
    }

    if (this.signupData.createPassword !== this.signupData.confirmPassword) {
      this.signupError = 'Passwords do not match';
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

  sendSignupVerificationOtp(): void {
    this.signupError = '';
    this.signupMessage = '';

    const payload = this.buildValidatedSignupPayload();
    if (!payload) return;

    this.isSendingSignupOtp = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();

    this.authService
      .sendSignupOtp(payload)
      .pipe(
        timeout(20000),
        finalize(() => {
          this.isSendingSignupOtp = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          this.signupStep = 'otp';
          this.signupOtp = ['', '', '', '', '', ''];
          this.signupMessage =
            res?.message || `Verification OTP sent to ${payload.email}`;
          this.startSignupResendTimer();
        },
        error: (error) => {
          this.signupError =
            error?.name === 'TimeoutError'
              ? 'Request timed out while sending verification OTP. Please check your internet connection and backend server.'
              : error.error?.message ||
                (error.status === 0
                  ? 'Cannot reach backend server. Please verify port 5000 is running.'
                  : 'Failed to send verification OTP. Please try again.');
        }
      });
  }

  submitSignup(): void {
    this.signupError = '';
    this.signupMessage = '';

    const payload = this.buildValidatedSignupPayload();
    if (!payload) return;

    const enteredOtp = this.signupOtp.join('');
    if (!/^\d{6}$/.test(enteredOtp)) {
      this.signupError = 'Please enter the 6-digit OTP sent to your email.';
      this.cdr.detectChanges();
      return;
    }

    this.isSigningUp = true;
    this.cdr.markForCheck();
    this.cdr.detectChanges();

    this.authService
      .signup({ ...payload, otp: enteredOtp })
      .pipe(
        timeout(15000),
        finalize(() => {
          this.isSigningUp = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.showSignup = false;
          this.signupStep = 'form';
          this.signupOtp = ['', '', '', '', '', ''];
          this.signupError = '';
          this.signupMessage = '';
          this.stopSignupResendTimer();

          // Return to login page and pre-fill credentials
          this.username = payload.username;
          this.password = payload.password;
          this.successMessage =
            'Email verified & account created successfully! Please click Login to continue to your Dashboard.';
          this.errorMessage = '';

          // Reset signup form
          this.signupData = {
            fullName: '',
            username: '',
            email: '',
            mobile: '',
            createPassword: '',
            confirmPassword: ''
          };
        },
        error: (error) => {
          const msg =
            error?.name === 'TimeoutError'
              ? 'Verification timed out. Please try again.'
              : error.error?.message ||
                (error.status === 0
                  ? 'Cannot reach backend server. Please verify port 5000 is running.'
                  : 'OTP verification failed. Please try again.');
          this.signupError = msg;
        }
      });
  }



  loginUser(): void {
    if (!this.username.trim() || !this.password) {
      this.errorMessage = 'Please enter your username and password';
      this.successMessage = '';
      this.cdr.detectChanges();
      return;
    }

    this.errorMessage = '';
    this.isLoggingIn = true;
    this.cdr.detectChanges();

    this.authService.login({
      username: this.username.trim(),
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.isLoggingIn = false;
        this.errorMessage = '';
        this.successMessage = '';
        this.cdr.detectChanges();

        // Navigate to user's first authorized route based on role & permissions
        this.router.navigate([this.authService.getDefaultAuthorizedRoute()]);
      },
      error: (err: any) => {
        this.isLoggingIn = false;
        this.errorMessage = err.error?.message || 'Invalid username or password';
        this.cdr.detectChanges();
      }
    });
  }

  refreshPage(): void {
    window.location.reload();
  }

  ngOnDestroy(): void {
    if (this.sliderInterval) {
      clearInterval(this.sliderInterval);
    }
    this.stopResendTimer();
    this.stopSignupResendTimer();
  }
}