import { ClipboardList, Home, Package } from 'lucide-react';
import { useAuthStore } from '../../../features/auth';
import { hasPermission } from '../../../shared/lib/permissions';
import { NavigationLink } from './navigation-link';
import styles from '../sidebar.module.css';

/**
 * Боковая навигация.
 *
 * Показывает ссылки на доступные разделы:
 * - Дашборд (все роли с правом dashboard.read);
 * - Цех (роли с правом shop.operate);
 * - Склад (роли с правом warehouse.execute).
 *
 * Проверка прав на клиенте — только для UX (скрытие недоступного).
 * Серверная проверка остается окончательной (см. ProtectedRoute).
 */
export const Sidebar = () => {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return null;
  }

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {hasPermission(user.role, 'dashboard.read') && (
          <NavigationLink to="/dashboard" icon={<Home size={20} aria-hidden="true" />}>
            Дашборд
          </NavigationLink>
        )}
        {hasPermission(user.role, 'shop.operate') && (
          <NavigationLink
            to="/shop/tasks/t-2"
            icon={<ClipboardList size={20} aria-hidden="true" />}
          >
            Цех
          </NavigationLink>
        )}
        {hasPermission(user.role, 'warehouse.execute') && (
          <NavigationLink to="/warehouse" icon={<Package size={20} aria-hidden="true" />}>
            Склад
          </NavigationLink>
        )}
      </nav>
    </aside>
  );
};
