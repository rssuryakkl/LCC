import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription, finalize } from 'rxjs';
import { AuthService, AuthUser } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit, OnChanges, OnDestroy {
  @Input() isOpen = false;
  @Output() closed = new EventEmitter<void>();

  private userSub?: Subscription;

  currentUser: AuthUser | null = null;
  drawerView: 'profile' | 'settings' | 'admin' = 'profile';

  // Inline profile edit state
  isEditingProfile = false;
  editFullName = '';
  editEmail = '';
  editMobileNumber = '';
  savingProfile = false;
  profileMessage = '';
  profileError = '';

  // Admin controls state
  adminBannerMessage = '';
  adminBannerError = '';
  usersList: AuthUser[] = [];
  loadingUsers = false;
  updatingUserId = '';

  constructor(
    private router: Router,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.userSub = this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']?.currentValue) {
      this.currentUser = this.authService.getCurrentUser();
      this.drawerView = 'profile';
      this.isEditingProfile = false;
      this.resetStatusMessages();
    }
  }

  ngOnDestroy(): void {
    this.userSub?.unsubscribe();
  }

  get displayName(): string {
    return (
      this.currentUser?.fullName ||
      this.currentUser?.name ||
      this.currentUser?.username ||
      'LCC User'
    );
  }

  get profileInitials(): string {
    const parts = this.displayName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  get isAdmin(): boolean {
    return (this.currentUser?.role || 'user').toLowerCase() === 'admin';
  }

  get canEditProfile(): boolean {
    return this.authService.hasModuleAccess('profile', 'edit');
  }

  get canAccessSettings(): boolean {
    return this.authService.hasModuleAccess('settings', 'view');
  }

  get roleLabel(): string {
    return this.authService.getRoleDisplayName(this.currentUser?.role);
  }

  get drawerTitle(): string {
    if (this.drawerView === 'settings') return 'Settings';
    if (this.drawerView === 'admin') return 'Admin Controls';
    return 'Profile';
  }

  closeDrawer(): void {
    this.isEditingProfile = false;
    this.drawerView = 'profile';
    this.closed.emit();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen) {
      this.closeDrawer();
    }
  }

  toggleInlineProfileEdit(): void {
    if (this.isEditingProfile) {
      this.cancelInlineProfileEdit();
      return;
    }
    this.editFullName = this.currentUser?.fullName || this.currentUser?.name || '';
    this.editEmail = this.currentUser?.email || '';
    this.editMobileNumber = this.currentUser?.mobileNumber || '';
    this.profileMessage = '';
    this.profileError = '';
    this.isEditingProfile = true;
  }

  cancelInlineProfileEdit(): void {
    this.isEditingProfile = false;
    this.profileError = '';
  }

  openSettings(): void {
    this.isEditingProfile = false;
    this.resetStatusMessages();
    this.drawerView = 'settings';
  }

  openAdminControls(): void {
    this.isEditingProfile = false;
    this.resetStatusMessages();
    if (this.canAccessSettings) {
      this.closeDrawer();
      this.router.navigate(['/settings']);
      return;
    }
    this.drawerView = 'admin';
    this.loadAdminUsers();
  }

  goToSettingsPage(): void {
    this.closeDrawer();
    this.router.navigate(['/settings']);
  }

  backToProfile(): void {
    this.isEditingProfile = false;
    this.drawerView = 'profile';
    this.resetStatusMessages();
  }

  private resetStatusMessages(): void {
    this.profileMessage = '';
    this.profileError = '';
    this.adminBannerMessage = '';
    this.adminBannerError = '';
  }

  loadAdminUsers(): void {
    this.loadingUsers = true;
    this.adminBannerError = '';
    this.cdr.markForCheck();

    this.authService
      .getAllUsers()
      .pipe(
        finalize(() => {
          this.loadingUsers = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          this.usersList = Array.isArray(res?.users) ? res.users : [];
        },
        error: (err) => {
          this.adminBannerError =
            err?.error?.message || 'Failed to load registered accounts.';
        }
      });
  }

  toggleUserRole(target: AuthUser): void {
    if (!target.id) return;
    const nextRole: 'admin' | 'user' =
      (target.role || 'user').toLowerCase() === 'admin' ? 'user' : 'admin';

    this.updatingUserId = target.id;
    this.adminBannerError = '';
    this.adminBannerMessage = '';
    this.cdr.markForCheck();

    this.authService
      .updateUserRole(target.id, nextRole)
      .pipe(
        finalize(() => {
          this.updatingUserId = '';
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          this.adminBannerMessage = res?.message || 'User role updated.';
          this.usersList = this.usersList.map(u =>
            u.id === target.id ? { ...u, role: nextRole } : u
          );
        },
        error: (err) => {
          this.adminBannerError =
            err?.error?.message || 'Failed to update user role.';
        }
      });
  }

  saveProfileSettings(): void {
    this.profileMessage = '';
    this.profileError = '';

    const fullName = this.editFullName.trim();
    const email = this.editEmail.trim();
    const mobileNumber = this.editMobileNumber.trim();

    if (!fullName) {
      this.profileError = 'Full name is required.';
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.profileError = 'Please enter a valid email address.';
      return;
    }
    if (!mobileNumber || !/^\d{10,15}$/.test(mobileNumber)) {
      this.profileError = 'Please enter a valid 10 to 15 digit mobile number.';
      return;
    }

    this.savingProfile = true;
    this.cdr.markForCheck();
    this.authService
      .updateProfile({ fullName, email, mobileNumber })
      .pipe(
        finalize(() => {
          this.savingProfile = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          this.isEditingProfile = false;
          this.profileMessage = res?.message || 'Profile updated successfully.';
        },
        error: (err) => {
          this.profileError = err?.error?.message || 'Failed to update profile.';
        }
      });
  }

  onLogout(): void {
    this.closeDrawer();
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
