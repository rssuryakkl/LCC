import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { MainLayout } from './layout/main-layout/main-layout';
import { authGuard, permissionGuard } from './guards/auth.guard';

export const routes: Routes = [
  // 1. Authentication routes (without sidebar)
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  // 2. Application routes (with sidebar + RBAC guards)
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        canActivate: [permissionGuard('dashboard')],
        loadComponent: () =>
          import('./pages/dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'products',
        canActivate: [permissionGuard('products')],
        loadComponent: () =>
          import('./pages/products/products').then(m => m.Products)
      },
      {
        path: 'lcc',
        canActivate: [permissionGuard('lcc')],
        loadComponent: () =>
          import('./pages/lcc/lcc.component').then(m => m.LccComponent)
      },
      {
        path: 'distribution',
        canActivate: [permissionGuard('distribution')],
        loadComponent: () =>
          import('./pages/distribution/distribution').then(m => m.Distribution)
      },
      {
        path: 'reports',
        canActivate: [permissionGuard('reports')],
        loadComponent: () =>
          import('./pages/reports/reports').then(m => m.ReportsComponent)
      },
      {
        path: 'settings',
        canActivate: [permissionGuard('settings')],
        loadComponent: () =>
          import('./pages/settings/settings').then(m => m.SettingsComponent)
      },
      {
        path: 'access-denied',
        loadComponent: () =>
          import('./pages/access-denied/access-denied').then(m => m.AccessDeniedComponent)
      }
    ]
  },

  // 3. Fallback route (unknown URLs)
  { path: '**', redirectTo: 'login' }
];
