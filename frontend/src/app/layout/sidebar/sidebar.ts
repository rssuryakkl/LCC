import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService, AuthUser, ModuleKey } from '../../services/auth.service';
import { ProfileComponent } from '../../pages/profile/profile';

interface NavMenuItem {
  name: string;
  route: string;
  module: ModuleKey;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, ProfileComponent],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar implements OnInit, OnDestroy {
  private userSub?: Subscription;

  currentUser: AuthUser | null = null;
  isMobileMenuOpen = false;
  isProfileDrawerOpen = false;

  private readonly allMenuItems: NavMenuItem[] = [
    { name: 'Dashboard', route: '/dashboard', module: 'dashboard' },
    { name: 'Products', route: '/products', module: 'products' },
    { name: 'LCC', route: '/lcc', module: 'lcc' },
    { name: 'Distribution', route: '/distribution', module: 'distribution' },
    { name: 'Reports', route: '/reports', module: 'reports' }
  ];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.authService.refreshMe();
    this.userSub = this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngOnDestroy(): void {
    this.userSub?.unsubscribe();
  }

  get menuItems(): NavMenuItem[] {
    return this.allMenuItems.filter(item =>
      this.authService.hasModuleAccess(item.module, 'view')
    );
  }

  get canViewProfile(): boolean {
    return this.authService.hasModuleAccess('profile', 'view');
  }

  get profileInitials(): string {
    const name =
      this.currentUser?.fullName ||
      this.currentUser?.name ||
      this.currentUser?.username ||
      'U';
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  openProfileDrawer(): void {
    this.isMobileMenuOpen = false;
    this.isProfileDrawerOpen = true;
  }

  closeProfileDrawer(): void {
    this.isProfileDrawerOpen = false;
  }

  toggleProfileDrawer(): void {
    if (this.isProfileDrawerOpen) {
      this.closeProfileDrawer();
    } else {
      this.openProfileDrawer();
    }
  }

  goToDashboard(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    this.router.navigate([this.authService.getDefaultAuthorizedRoute()]);
  }
}
