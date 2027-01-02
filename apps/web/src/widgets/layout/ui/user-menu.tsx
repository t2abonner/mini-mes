import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../features/auth';
import { authApiService } from '../../../shared/api/auth-api-service';
import { Button } from '../../../shared/ui';
import styles from '../user-menu.module.css';

/**
 * Меню пользователя в шапке.
 *
 * Показывает имя текущего пользователя и предоставляет действие "Выйти".
 * При выходе:
 * 1. Вызываем authApiService.logout() — отзываем сессию на сервере;
 * 2. Очищаем auth-store (даже если запрос не удался);
 * 3. Редиректим на /login.
 *
 * Редирект происходит автоматически через PublicRoute: как только
 * accessToken станет null, роутер сам направит на страницу входа.
 */
export const UserMenu = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const handleLogout = async () => {
    await authApiService.logout();
    navigate('/login', { replace: true });
  };

  if (!user) {
    return null;
  }

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="secondary" className={styles.trigger}>
          <User size={16} aria-hidden="true" />
          <span className={styles.username}>{user.fullName}</span>
        </Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content className={styles.content} align="end" sideOffset={4}>
          <DropdownMenu.Label className={styles.label}>
            {user.fullName}
            <br />
            <span className={styles.role}>{user.role}</span>
          </DropdownMenu.Label>
          <DropdownMenu.Separator className={styles.separator} />
          <DropdownMenu.Item className={styles.item} onSelect={() => void handleLogout()}>
            <LogOut size={16} aria-hidden="true" />
            <span>Выйти</span>
          </DropdownMenu.Item>
          <DropdownMenu.Arrow className={styles.arrow} />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
