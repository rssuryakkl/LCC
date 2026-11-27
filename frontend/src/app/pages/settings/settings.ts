import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subscription, finalize, timeout } from 'rxjs';
import {
  ALL_MODULES,
  AuthService,
  AuthUser,
  ModuleKey,
  ModulePermission,
  PermissionAction,
  UserPermissions,
  UserRole,
  cloneRolePermissions,
  normalizePermissions,
  normalizeUserRole
} from '../../services/auth.service';

interface ModuleMeta {
  key: ModuleKey;
  label: string;
  description: string;
  supportsCrud: boolean;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class SettingsComponent implements OnInit, OnDestroy {
  private userSub?: Subscription;

  currentAdmin: AuthUser | null = null;
  users: AuthUser[] = [];
  loading = false;
  saving = false;
  togglingUserId = '';

  // Filters
  searchText = '';
  roleFilter: 'ALL' | UserRole = 'ALL';
  statusFilter: 'ALL' | 'ACTIVE' | 'DISABLED' = 'ALL';

  // Status feedback
  bannerSuccess = '';
  bannerError = '';

  // Permission editor state
  selectedUser: AuthUser | null = null;
  editRole: UserRole = 'user';
  editIsActive = true;
  editPermissions: UserPermissions = cloneRolePermissions('user');
  editorError = '';

  readonly moduleMetaList: ModuleMeta[] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      description: 'Analytics overview, stock movement & alerts',
      supportsCrud: false
    },
    {
      key: 'products',
      label: 'Products',
      description: 'Warehouse inventory CRUD, restock & transfers',
      supportsCrud: true
    },
    {
      key: 'lcc',
      label: 'LCC',
      description: 'LCC inventory overview & distribution handoff',
      supportsCrud: true
    },
    {
      key: 'distribution',
      label: 'Distribution',
      description: 'Volunteer distribution, tracking & proof verification',
      supportsCrud: true
    },
    {
      key: 'reports',
      label: 'Reports',
      description: 'Transaction logs & audit exports',
      supportsCrud: true
    },
    {
      key: 'profile',
      label: 'Profile',
      description: 'Account details & inline profile edits',
      supportsCrud: false
    },
    {
      key: 'settings',
      label: 'Settings',
      description: 'Admin user, role & permission management',
      supportsCrud: true
    }
  ];

  readonly crudActions: { key: PermissionAction; label: string }[] = [
    { key: 'view', label: 'View' },
    { key: 'create', label: 'Create' },
    { key: 'edit', label: 'Edit' },
    { key: 'delete', label: 'Delete' }
  ];

  constructor(
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.currentAdmin = this.authService.getCurrentUser();
    this.userSub = this.authService.currentUser$.subscribe(user => {
      this.currentAdmin = user;
    });
    this.loadUsers();
  }

  ngOnDestroy(): void {
    this.userSub?.unsubscribe();
  }

  loadUsers(): void {
    this.loading = true;
    this.bannerError = '';
    this.cdr.markForCheck();

    this.authService
      .getAllUsers()
      .pipe(
        timeout(15000),
        finalize(() => {
          this.loading = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          this.users = (Array.isArray(res?.users) ? res.users : []).map(u => ({
            ...u,
            role: normalizeUserRole(u.role),
            isActive: u.isActive !== false,
            permissions: normalizePermissions(u.permissions, u.role)
          }));
        },
        error: (err) => {
          this.bannerError =
            err?.error?.message || 'Failed to load registered users.';
        }
      });
  }

  get totalUsersCount(): number {
    return this.users.length;
  }

  get activeUsersCount(): number {
    return this.users.filter(u => u.isActive !== false).length;
  }

  get managersCount(): number {
    return this.users.filter(u => normalizeUserRole(u.role) === 'manager').length;
  }

  get normalUsersCount(): number {
    return this.users.filter(u => normalizeUserRole(u.role) === 'user').length;
  }

  get filteredUsers(): AuthUser[] {
    const q = this.searchText.trim().toLowerCase();
    return this.users.filter(u => {
      const role = normalizeUserRole(u.role);
      const active = u.isActive !== false;

      if (this.roleFilter !== 'ALL' && role !== this.roleFilter) {
        return false;
      }
      if (this.statusFilter === 'ACTIVE' && !active) {
        return false;
      }
      if (this.statusFilter === 'DISABLED' && active) {
        return false;
      }
      if (q) {
        const hay = `${u.fullName || ''} ${u.name || ''} ${u.username || ''} ${u.email || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  getUserInitials(user: AuthUser): string {
    const name = user.fullName || user.name || user.username || 'U';
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  getRoleLabel(role?: string): string {
    return this.authService.getRoleDisplayName(role);
  }

  getEnabledModuleBadges(user: AuthUser): { label: string; viewOnly: boolean }[] {
    const perms = normalizePermissions(user.permissions, user.role);
    const list: { label: string; viewOnly: boolean }[] = [];
    for (const meta of this.moduleMetaList) {
      const p = perms[meta.key];
      if (p?.enabled && p.view) {
        const viewOnly = meta.key === 'reports' && !p.create && !p.edit && !p.delete;
        list.push({ label: meta.label, viewOnly });
      }
    }
    return list;
  }

  isSelfUser(user: AuthUser): boolean {
    return Boolean(this.currentAdmin?.id && user.id === this.currentAdmin.id);
  }

  quickToggleStatus(user: AuthUser): void {
    if (!user.id || this.togglingUserId) return;
    if (this.isSelfUser(user)) {
      this.bannerError = 'You cannot disable your own active Admin account.';
      return;
    }

    const nextActive = user.isActive === false;
    const role = normalizeUserRole(user.role);
    const permissions = normalizePermissions(user.permissions, role);

    this.togglingUserId = user.id;
    this.bannerError = '';
    this.bannerSuccess = '';
    this.cdr.markForCheck();

    this.authService
      .updateUserAccess(user.id, { role, isActive: nextActive, permissions })
      .pipe(
        timeout(15000),
        finalize(() => {
          this.togglingUserId = '';
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          this.users = this.users.map(u =>
            u.id === user.id ? { ...res.user } : u
          );
          this.bannerSuccess = `${user.fullName || user.username} access ${nextActive ? 'enabled' : 'disabled'}.`;
        },
        error: (err) => {
          this.bannerError = err?.error?.message || 'Failed to update account status.';
        }
      });
  }

  openPermissionEditor(user: AuthUser): void {
    this.selectedUser = user;
    this.editRole = normalizeUserRole(user.role);
    this.editIsActive = user.isActive !== false;
    this.editPermissions = normalizePermissions(user.permissions, this.editRole);
    this.editorError = '';
    this.bannerError = '';
    this.bannerSuccess = '';
  }

  closePermissionEditor(): void {
    this.selectedUser = null;
    this.editorError = '';
  }

  onRoleDropdownChange(newRole: UserRole): void {
    this.editRole = normalizeUserRole(newRole);
    this.editPermissions = cloneRolePermissions(this.editRole);
    this.editorError = '';
  }

  resetToRoleDefaults(): void {
    this.editPermissions = cloneRolePermissions(this.editRole);
  }

  isModuleLocked(moduleKey: ModuleKey): boolean {
    if (this.editRole === 'admin') return true;
    if (moduleKey === 'settings') return true;
    return false;
  }

  isActionLocked(moduleKey: ModuleKey, action: PermissionAction): boolean {
    if (this.editRole === 'admin') return true;
    if (moduleKey === 'settings') return true;
    if (this.editRole === 'manager' && moduleKey === 'reports' && action !== 'view') {
      return true;
    }
    return false;
  }

  toggleModuleEnabled(moduleKey: ModuleKey): void {
    if (this.isModuleLocked(moduleKey)) return;
    const current = this.editPermissions[moduleKey];
    const nextEnabled = !current.enabled;

    if (!nextEnabled) {
      this.editPermissions[moduleKey] = {
        enabled: false,
        view: false,
        create: false,
        edit: false,
        delete: false
      };
      return;
    }

    if (this.editRole === 'manager' && moduleKey === 'reports') {
      this.editPermissions[moduleKey] = {
        enabled: true,
        view: true,
        create: false,
        edit: false,
        delete: false
      };
      return;
    }

    const meta = this.moduleMetaList.find(m => m.key === moduleKey);
    this.editPermissions[moduleKey] = {
      enabled: true,
      view: true,
      create: meta?.supportsCrud ? true : true,
      edit: meta?.supportsCrud ? true : true,
      delete: meta?.supportsCrud && moduleKey !== 'profile' ? true : false
    };
  }

  toggleModuleAction(moduleKey: ModuleKey, action: PermissionAction): void {
    if (this.isActionLocked(moduleKey, action)) return;
    const perm: ModulePermission = this.editPermissions[moduleKey];
    if (!perm.enabled) {
      perm.enabled = true;
      perm.view = true;
    }

    perm[action] = !perm[action];

    if (action !== 'view' && perm[action]) {
      perm.view = true;
    }
    if (action === 'view' && !perm.view) {
      perm.enabled = false;
      perm.create = false;
      perm.edit = false;
      perm.delete = false;
    }
  }

  saveUserPermissions(): void {
    if (!this.selectedUser?.id) return;

    this.editorError = '';
    this.bannerError = '';
    this.bannerSuccess = '';

    const normalizedPerms = normalizePermissions(this.editPermissions, this.editRole);
    this.saving = true;
    this.cdr.markForCheck();

    this.authService
      .updateUserAccess(this.selectedUser.id, {
        role: this.editRole,
        isActive: this.editIsActive,
        permissions: normalizedPerms
      })
      .pipe(
        timeout(15000),
        finalize(() => {
          this.saving = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          const updated = {
            ...res.user,
            role: normalizeUserRole(res.user.role),
            isActive: res.user.isActive !== false,
            permissions: normalizePermissions(res.user.permissions, res.user.role)
          };
          this.users = this.users.map(u => (u.id === updated.id ? updated : u));
          this.bannerSuccess =
            res?.message ||
            `Saved role & permissions for ${updated.fullName || updated.username}.`;
          this.closePermissionEditor();
        },
        error: (err) => {
          this.editorError =
            err?.error?.message || 'Failed to save user permissions.';
        }
      });
  }

  clearFilters(): void {
    this.searchText = '';
    this.roleFilter = 'ALL';
    this.statusFilter = 'ALL';
  }
}
