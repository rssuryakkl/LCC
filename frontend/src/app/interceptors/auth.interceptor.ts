import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  const isPublicAuthCall =
    req.url.includes('/api/auth/login') ||
    req.url.includes('/api/auth/signup') ||
    req.url.includes('/api/auth/forgot-password');

  const authReq =
    token && !isPublicAuthCall && !req.headers.has('Authorization')
      ? req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        })
      : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (!isPublicAuthCall) {
        if (err.status === 401) {
          authService.logout();
          if (!router.url.startsWith('/login')) {
            router.navigate(['/login']);
          }
        } else if (
          err.status === 403 &&
          String(err.error?.message || '').toLowerCase().includes('disabled')
        ) {
          authService.logout();
          if (!router.url.startsWith('/login')) {
            router.navigate(['/login']);
          }
        }
      }
      return throwError(() => err);
    })
  );
};
