import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../features/auth';
import { hasPermission } from '../../shared/lib/permissions';
import type { Permission } from '../../shared/lib/permissions';

interface ProtectedRouteProps {
  children: ReactNode;
  /** Право, требуемое для маршрута; без него — достаточно авторизации. */
  requiredPermission?: Permission;
}

/**
 * Защищённый маршрут (док. 6, §15.3):
 * нет сессии → /login с запоминанием исходного пути;
 * сессия есть, но нет права → /forbidden.
 */
export const ProtectedRoute = ({ children, requiredPermission }: ProtectedRouteProps) => {
  const location = useLocation();
  const accessToken = useAuthStore((state) => state.accessToken);
  const user = useAuthStore((state) => state.user);

  if (!accessToken || !user) {
    // state.from — «обратный билет»: после входа PublicRoute вернёт пользователя сюда
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (requiredPermission !== undefined && !hasPermission(user.role, requiredPermission)) {
    return <Navigate to="/forbidden" replace />;
  }
  return <>{children}</>;
};
