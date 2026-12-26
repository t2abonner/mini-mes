import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import type { Location as RouterLocation } from 'react-router-dom';
import { useAuthStore } from '../../features/auth';

interface PublicRouteProps {
  children: ReactNode;
}

/** Форма state, которую передаёт ProtectedRoute при редиректе на /login. */
interface LoginLocationState {
  from?: RouterLocation;
}

/**
 * Публичный маршрут: авторизованному на /login делать нечего —
 * возвращаем его на сохранённый путь (включая query-строку!) или на /dashboard.
 */
export const PublicRoute = ({ children }: PublicRouteProps) => {
  const location = useLocation();
  const accessToken = useAuthStore((state) => state.accessToken);
  const user = useAuthStore((state) => state.user);

  if (accessToken && user) {
    const from = (location.state as LoginLocationState | null)?.from;
    const to = from ? { pathname: from.pathname, search: from.search } : '/dashboard';
    return <Navigate to={to} replace />;
  }
  return <>{children}</>;
};
