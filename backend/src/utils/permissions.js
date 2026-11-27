const VALID_ROLES = ['user', 'manager', 'admin'];

const MODULES = [
  'dashboard',
  'products',
  'lcc',
  'distribution',
  'reports',
  'profile',
  'settings'
];

const ACTIONS = ['view', 'create', 'edit', 'delete'];

const fullAccess = () => ({
  enabled: true,
  view: true,
  create: true,
  edit: true,
  delete: true
});

const noAccess = () => ({
  enabled: false,
  view: false,
  create: false,
  edit: false,
  delete: false
});

const viewOnlyAccess = () => ({
  enabled: true,
  view: true,
  create: false,
  edit: false,
  delete: false
});

const DEFAULT_ROLE_PERMISSIONS = {
  user: {
    dashboard: noAccess(),
    products: noAccess(),
    lcc: noAccess(),
    distribution: fullAccess(),
    reports: noAccess(),
    profile: {
      enabled: true,
      view: true,
      create: true,
      edit: true,
      delete: false
    },
    settings: noAccess()
  },
  manager: {
    dashboard: fullAccess(),
    products: fullAccess(),
    lcc: fullAccess(),
    distribution: fullAccess(),
    reports: viewOnlyAccess(),
    profile: {
      enabled: true,
      view: true,
      create: true,
      edit: true,
      delete: false
    },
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

const getDefaultPermissionsForRole = (role = 'user') => {
  const normalizedRole = VALID_ROLES.includes(String(role).toLowerCase())
    ? String(role).toLowerCase()
    : 'user';
  const template = DEFAULT_ROLE_PERMISSIONS[normalizedRole];
  const copy = {};
  for (const mod of MODULES) {
    copy[mod] = { ...template[mod] };
  }
  return copy;
};

/**
 * Normalizes and enforces role security constraints:
 * - Admin always has full access to every module.
 * - Non-admins cannot access Admin Settings.
 * - Managers are strictly View Only on Reports (no create/edit/delete).
 */
const normalizePermissions = (rawPermissions, role = 'user') => {
  const normalizedRole = VALID_ROLES.includes(String(role).toLowerCase())
    ? String(role).toLowerCase()
    : 'user';

  if (normalizedRole === 'admin') {
    return getDefaultPermissionsForRole('admin');
  }

  const defaults = getDefaultPermissionsForRole(normalizedRole);
  const source = rawPermissions && typeof rawPermissions === 'object' ? rawPermissions : {};
  const result = {};

  for (const mod of MODULES) {
    const base = defaults[mod];
    const incoming = source[mod] && typeof source[mod] === 'object' ? source[mod] : null;

    if (!incoming) {
      result[mod] = { ...base };
      continue;
    }

    const enabled = Boolean(incoming.enabled);
    if (!enabled) {
      result[mod] = noAccess();
      continue;
    }

    const entry = {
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

  // Enforce strict role security invariants
  result.settings = noAccess();
  if (normalizedRole === 'manager' && result.reports.enabled) {
    result.reports = {
      enabled: true,
      view: true,
      create: false,
      edit: false,
      delete: false
    };
  }

  return result;
};

const hasPermission = (user, moduleKey, action = 'view') => {
  if (!user || user.isActive === false) return false;
  if (String(user.role || '').toLowerCase() === 'admin') return true;

  const perms = normalizePermissions(user.permissions, user.role);
  const modPerms = perms[moduleKey];
  if (!modPerms || !modPerms.enabled) return false;

  if (!ACTIONS.includes(action)) return Boolean(modPerms.view);
  return Boolean(modPerms[action]);
};

module.exports = {
  VALID_ROLES,
  MODULES,
  ACTIONS,
  DEFAULT_ROLE_PERMISSIONS,
  getDefaultPermissionsForRole,
  normalizePermissions,
  hasPermission
};
