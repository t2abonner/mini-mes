import type { Role } from '@mini-mes/contracts';

/** Коды прав учебного контура (документ 6, §9.2). */
export type Permission =
  | 'dashboard.read'
  | 'orders.read'
  | 'shop.operate'
  | 'shop.manage'
  | 'warehouse.execute'
  | 'defects.create'
  | 'notifications.read';

/**
 * Матрица «роль → права» (документ 6, §9.3).
 * Это ЗЕРКАЛО матрицы мок-сервера для UX (редиректы/скрытие действий);
 * окончательную проверку всегда делает сервер (§17.2) — клиент ей не верит.
 */
const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  shop_master: [
    'dashboard.read',
    'orders.read',
    'shop.operate',
    'shop.manage',
    'defects.create',
    'notifications.read',
  ],
  machine_operator: ['dashboard.read', 'shop.operate', 'defects.create', 'notifications.read'],
  warehouse: ['dashboard.read', 'warehouse.execute', 'notifications.read'],
  manager: ['dashboard.read', 'notifications.read'],
};

/** Есть ли у роли право; null/undefined вместо роли — всегда «нет». */
export const hasPermission = (role: Role | null | undefined, permission: Permission): boolean =>
  role !== undefined && role !== null && ROLE_PERMISSIONS[role].includes(permission);
