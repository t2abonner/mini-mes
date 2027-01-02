import { Link } from 'react-router-dom';
import { Button, Card, CardContent, CardHeader, CardTitle } from '../../shared/ui';
import { useAuthStore } from '../../features/auth';
import { authApiService } from '../../shared/api/auth-api-service';

export const DashboardPage = () => {
  const user = useAuthStore((state) => state.user);

  const handleLogout = async () => {
    await authApiService.logout();
  };

  return (
    <main style={{ display: 'grid', gap: 16 }}>
      <header>
        <h1 style={{ margin: 0 }}>Дашборд</h1>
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
          <Button variant="secondary" onClick={() => void handleLogout()}>
            Выйти (дублирует кнопку в шапке)
          </Button>
        </CardContent>
      </Card>
    </main>
  );
};
