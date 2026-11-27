import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export type UserRole = 'user' | 'manager' | 'admin';

export type ModuleKey =
  | 'dashboard'
  | 'products'
  | 'lcc'
  | 'distribution'
  | 'reports'
  | 'profile'
  | 'settings';

export type PermissionAction = 'view' | 'create' | 'edit' | 'delete';

export interface ModulePermission {
  enabled: boolean;
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

export type UserPermissions = Record<ModuleKey, ModulePermission>;

export const ALL_MODULES: ModuleKey[] = [
  'dashboard',
  'products',
  'lcc',
  'distribution',
  'reports',
  'profile',
  'settings'
];

const fullAccess = (): ModulePermission => ({
  enabled: true,
  view: true,
  create: true,
  edit: true,
  delete: true
});

const noAccess = (): ModulePermission => ({
  enabled: false,
  view: false,
  create: false,
  edit: false,
  delete: false
});

const viewOnlyAccess = (): ModulePermission => ({
  enabled: true,
  view: true,
  create: false,
  edit: false,
  delete: false
});

export const DEFAULT_ROLE_PERMISSIONS: Record<UserRole, UserPermissions> = {
  user: {
    dashboard: noAccess(),
    products: noAccess(),
    lcc: noAccess(),
    distribution: { enabled: true, view: true, create: false, edit: false, delete: false },
    reports: noAccess(),
    profile: { enabled: true, view: true, create: true, edit: true, delete: false },
    settings: noAccess()
  },
  manager: {
    dashboard: fullAccess(),
    products: { enabled: true, view: true, create: true, edit: true, delete: false },
    lcc: { enabled: true, view: true, create: true, edit: true, delete: false },
    distribution: { enabled: true, view: true, create: true, edit: true, delete: false },
    reports: viewOnlyAccess(),
    profile: { enabled: true, view: true, create: true, edit: true, delete: false },
    settings: noAccess()
  },
  admin: {
    dashboard: fullAccess(),
    products: fullAccess(),
    lcc: fullAccess(),
    distribution: fullAccess(),
    reports: fullAccess(),
    profile: fullAccess(),
    settings: fullAccess()
  }
};

export interface AuthUser {
  id?: string;
  fullName?: string;
  name?: string;
  username?: string;
  email?: string;
  mobileNumber?: string;
  role?: UserRole | string;
  isActive?: boolean;
  permissions?: Partial<UserPermissions>;
  isEmailVerified?: boolean;
  createdAt?: string;
}

export interface SignupRequest {
  fullName: string;
  username: string;
  email: string;
  mobileNumber: string;
  password: string;
  confirmPassword: string;
  otp?: string;
}

export function normalizeUserRole(role?: string): UserRole {
  const r = String(role || 'user').toLowerCase();
  if (r === 'admin' || r === 'manager' || r === 'user') return r;
  return 'user';
}

export function cloneRolePermissions(role: UserRole): UserPermissions {
  const base = DEFAULT_ROLE_PERMISSIONS[role];
  const copy = {} as UserPermissions;
  for (const mod of ALL_MODULES) {
    copy[mod] = { ...base[mod] };
  }
  return copy;
}

export function normalizePermissions(
  rawPermissions: Partial<UserPermissions> | undefined,
  role?: string
): UserPermissions {
  const normalizedRole = normalizeUserRole(role);
  const defaults = cloneRolePermissions(normalizedRole);
  const source =
    rawPermissions && typeof rawPermissions === 'object' && Object.keys(rawPermissions).length > 0
      ? rawPermissions
      : null;

  if (!source) {
    return defaults;
  }

  const result = {} as UserPermissions;

  for (const mod of ALL_MODULES) {
    const incoming = source[mod];
    if (!incoming || typeof incoming !== 'object') {
      result[mod] = { ...defaults[mod] };
      continue;
    }

    if (!incoming.enabled) {
      result[mod] = noAccess();
      continue;
    }

    const entry: ModulePermission = {
      enabled: true,
      view: incoming.view !== undefined ? Boolean(incoming.view) : true,
      create: Boolean(incoming.create),
      edit: Boolean(incoming.edit),
      delete: Boolean(incoming.delete)
    };
    if (!entry.view && (entry.create || entry.edit || entry.delete)) {
      entry.view = true;
    }
    result[mod] = entry;
  }

  return result;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<AuthUser | null>(this.readStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  private get baseUrl(): string {
    const host =
      typeof window !== 'undefined' && window.location.hostname
        ? window.location.hostname
        : 'localhost';
    return `http://${host}:5000/api/auth`;
  }

  constructor(private http: HttpClient) {}

  private readStoredUser(): AuthUser | null {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    try {
      const raw = localStorage.getItem('currentUser');
      if (!raw) return null;
      const parsed = JSON.parse(raw) as AuthUser;
      const role = normalizeUserRole(parsed.role);
      return {
        ...parsed,
        role,
        isActive: parsed.isActive !== false,
        permissions: normalizePermissions(parsed.permissions, role)
      };
    } catch {
      return null;
    }
  }

  getToken(): string {
    if (typeof window === 'undefined' || !window.localStorage) {
      return '';
    }
    return localStorage.getItem('authToken') || '';
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    const user = this.currentUserSubject.value || this.readStoredUser();
    return Boolean(token && user && user.isActive !== false);
  }

  getCurrentUser(): AuthUser | null {
    const fresh = this.readStoredUser();
    if (JSON.stringify(fresh) !== JSON.stringify(this.currentUserSubject.value)) {
      this.currentUserSubject.next(fresh);
    }
    return fresh;
  }

  private setCurrentUser(user: AuthUser | null): void {
    const normalized = user
      ? {
          ...user,
          role: normalizeUserRole(user.role),
          isActive: user.isActive !== false,
          permissions: normalizePermissions(user.permissions, user.role)
        }
      : null;

    if (typeof window !== 'undefined' && window.localStorage) {
      if (normalized) {
        localStorage.setItem('currentUser', JSON.stringify(normalized));
      } else {
        localStorage.removeItem('currentUser');
      }
    }
    this.currentUserSubject.next(normalized);
  }

  getEffectivePermissions(user?: AuthUser | null): UserPermissions {
    const target = user ?? this.currentUserSubject.value ?? this.readStoredUser();
    return normalizePermissions(target?.permissions, target?.role);
  }

  hasModuleAccess(moduleKey: ModuleKey, action: PermissionAction = 'view'): boolean {
    const user = this.currentUserSubject.value || this.readStoredUser();
    if (!user || user.isActive === false) return false;

    const perms = this.getEffectivePermissions(user);
    const modPerms = perms[moduleKey];
    if (!modPerms || !modPerms.enabled) return false;
    return Boolean(modPerms[action]);
  }

  getDefaultAuthorizedRoute(): string {
    if (!this.isLoggedIn()) return '/login';
    const order: { module: ModuleKey; route: string }[] = [
      { module: 'dashboard', route: '/dashboard' },
      { module: 'distribution', route: '/distribution' },
      { module: 'products', route: '/products' },
      { module: 'lcc', route: '/lcc' },
      { module: 'reports', route: '/reports' },
      { module: 'settings', route: '/settings' }
    ];
    const match = order.find(item => this.hasModuleAccess(item.module, 'view'));
    return match ? match.route : '/access-denied';
  }

  getRoleDisplayName(role?: string): string {
    const r = normalizeUserRole(role);
    if (r === 'admin') return 'Admin';
    if (r === 'manager') return 'Manager';
    return 'User';
  }

  private authHeaders(): Record<string, string> {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  refreshMe(): void {
    if (!this.getToken()) return;
    this.http
      .get<{ success: boolean; user: AuthUser }>(`${this.baseUrl}/me`, {
        headers: this.authHeaders()
      })
      .subscribe({
        next: (res) => {
          if (res?.success && res.user) {
            this.setCurrentUser(res.user);
          }
        },
        error: () => {
          // Handled safely by auth interceptor on 401/403 if session invalidated
        }
      });
  }

  sendSignupOtp(data: SignupRequest): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(
      `${this.baseUrl}/signup/send-otp`,
      data
    );
  }

  signup(data: SignupRequest): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/signup`, data).pipe(
      tap({
        next: (response) => {
          if (typeof window !== 'undefined' && window.localStorage && response?.token) {
            localStorage.setItem('authToken', response.token);
          }
          const savedUser: AuthUser = response?.user || {
            fullName: data.fullName,
            name: data.fullName,
            username: data.username,
            email: data.email,
            mobileNumber: data.mobileNumber,
            role: 'user',
            isActive: true,
            permissions: cloneRolePermissions('user')
          };
          this.setCurrentUser(savedUser);
        }
      })
    );
  }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, credentials).pipe(
      tap({
        next: (response) => {
          if (typeof window !== 'undefined' && window.localStorage) {
            if (response.token) {
              localStorage.setItem('authToken', response.token);
            }
          }
          if (response.user) {
            this.setCurrentUser(response.user);
          }
        }
      })
    );
  }

  isAdmin(): boolean {
    const user = this.currentUserSubject.value || this.readStoredUser();
    return Boolean(user && user.isActive !== false && normalizeUserRole(user.role) === 'admin');
  }

  getProfileDisplayName(): string {
    const user = this.currentUserSubject.value || this.readStoredUser();
    return String(user?.fullName || user?.username || '').trim();
  }

  updateProfile(payload: {
    fullName?: string;
    email?: string;
    mobileNumber?: string;
    currentPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
  }): Observable<any> {
    return this.http
      .patch<any>(`${this.baseUrl}/profile`, payload, {
        headers: this.authHeaders()
      })
      .pipe(
        tap({
          next: (response) => {
            if (response?.user) {
              this.setCurrentUser(response.user);
            }
          }
        })
      );
  }

  declareAdmin(): Observable<any> {
    return this.http
      .post<any>(
        `${this.baseUrl}/declare-admin`,
        {},
        { headers: this.authHeaders() }
      )
      .pipe(
        tap({
          next: (response) => {
            if (typeof window !== 'undefined' && window.localStorage && response?.token) {
              localStorage.setItem('authToken', response.token);
            }
            if (response?.user) {
              this.setCurrentUser(response.user);
            }
          }
        })
      );
  }

  getAllUsers(): Observable<{
    success: boolean;
    users: AuthUser[];
    roleTemplates?: Record<UserRole, UserPermissions>;
  }> {
    return this.http.get<{
      success: boolean;
      users: AuthUser[];
      roleTemplates?: Record<UserRole, UserPermissions>;
    }>(`${this.baseUrl}/users`, { headers: this.authHeaders() });
  }

  updateUserAccess(
    userId: string,
    payload: {
      role: UserRole;
      isActive: boolean;
      permissions: UserPermissions;
    }
  ): Observable<{ success: boolean; message: string; user: AuthUser; token?: string }> {
    return this.http
      .patch<{ success: boolean; message: string; user: AuthUser; token?: string }>(
        `${this.baseUrl}/users/${encodeURIComponent(userId)}/permissions`,
        payload,
        { headers: this.authHeaders() }
      )
      .pipe(
        tap({
          next: (response) => {
            if (typeof window !== 'undefined' && window.localStorage && response?.token) {
              localStorage.setItem('authToken', response.token);
            }
            const current = this.currentUserSubject.value;
            if (response?.user && current && response.user.id === current.id) {
              this.setCurrentUser(response.user);
            }
          }
        })
      );
  }

  updateUserRole(userId: string, role: UserRole): Observable<any> {
    return this.http
      .patch<any>(
        `${this.baseUrl}/users/${encodeURIComponent(userId)}/role`,
        { role },
        { headers: this.authHeaders() }
      )
      .pipe(
        tap({
          next: (response) => {
            if (typeof window !== 'undefined' && window.localStorage && response?.token) {
              localStorage.setItem('authToken', response.token);
            }
            const current = this.currentUserSubject.value;
            if (response?.user && current && response.user.id === current.id) {
              this.setCurrentUser(response.user);
            }
          }
        })
      );
  }

  sendForgotPasswordOtp(email: string): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(
      `${this.baseUrl}/forgot-password/send-otp`,
      { email }
    );
  }

  verifyForgotPasswordOtp(
    email: string,
    otp: string
  ): Observable<{ success: boolean; message: string; resetToken: string }> {
    return this.http.post<{ success: boolean; message: string; resetToken: string }>(
      `${this.baseUrl}/forgot-password/verify-otp`,
      { email, otp }
    );
  }

  resetPasswordWithOtp(payload: {
    email: string;
    resetToken: string;
    newPassword: string;
    confirmPassword: string;
  }): Observable<{ success: boolean; message: string; username?: string }> {
    return this.http.post<{ success: boolean; message: string; username?: string }>(
      `${this.baseUrl}/forgot-password/reset-password`,
      payload
    );
  }

  logout(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('currentUser');
    }
    this.currentUserSubject.next(null);
  }
}
