import { useState } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, FieldError } from '../../shared/ui';
import { authApiService } from '../../shared/api/auth-api-service';

/** Демо-учётки стенда по одной на роль (док. 6, §10.1). */
const DEMO_ACCOUNTS = [
  { username: 'master', password: 'master123', label: 'Мастер смены' },
  { username: 'operator', password: 'operator123', label: 'Оператор станка' },
  { username: 'warehouse', password: 'warehouse123', label: 'Кладовщик' },
  { username: 'manager', password: 'manager123', label: 'Менеджер' },
] as const;

/**
 * Временная заглушка входа (MM-307): кнопки по ролям, чтобы проверять
 * ролевые редиректы. Настоящая форма RHF+Zod придёт в MM-308 и заменит её.
 */
export const LoginPage = () => {
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (username: string, password: string) => {
    setPending(username);
    setError(null);
    try {
      await authApiService.login({ username, password });
      // Сессия в сторе → PublicRoute сам сделает редирект (from или /dashboard)
    } catch {
      setError('Не удалось войти. Проверьте, что запущен мок-сервер (npm run dev:api).');
      setPending(null);
    }
  };

  return (
    <main style={{ margin: '80px auto', maxWidth: 360 }}>
      <Card>
        <CardHeader>
          <CardTitle>Вход в систему</CardTitle>
        </CardHeader>
        <CardContent style={{ display: 'grid', gap: 8 }}>
          {DEMO_ACCOUNTS.map((account) => (
            <Button
              key={account.username}
              variant="secondary"
              loading={pending === account.username}
              onClick={() => void handleLogin(account.username, account.password)}
            >
              Войти как: {account.label}
            </Button>
          ))}
          <FieldError>{error}</FieldError>
        </CardContent>
      </Card>
    </main>
  );
};
