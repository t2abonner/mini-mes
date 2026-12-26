import { Link } from 'react-router-dom';
import { Button, Card, CardContent, CardHeader, CardTitle } from '../../shared/ui';
import { useAuthStore } from '../../features/auth';
import { ThemeToggle } from '../../features/theme';
import { authApiService } from '../../shared/api/auth-api-service';

/**
 * Заглушка дашборда (MM-307).
 * TODO(MM-309): ThemeToggle переедет в шапку виджета layout — здесь он временно.
 */
export const DashboardPage = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <main style={{ display: 'grid', gap: 16, margin: 24 }}>
      <header
        style={{ alignItems: 'center', display: 'flex', justifyContent: 'space-between', gap: 8 }}
      >
        <h1 style={{ margin: 0 }}>Дашборд</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <ThemeToggle />
          <Button variant="secondary" onClick={() => void authApiService.logout()}>
            Выйти
          </Button>
        </div>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Сессия</CardTitle>
        </CardHeader>
        <CardContent style={{ display: 'grid', gap: 8 }}>
          <p style={{ margin: 0 }}>
            {user?.fullName} · роль: {user?.role}
          </p>
          <nav style={{ display: 'flex', gap: 16 }}>
            <Link to="/shop/tasks/t-2">Цеховое задание t-2</Link>
            <Link to="/warehouse">Склад</Link>
          </nav>
        </CardContent>
      </Card>
    </main>
  );
};
