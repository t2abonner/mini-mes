import { Factory } from 'lucide-react';
import { ThemeToggle } from '../../../features/theme';
import { UserMenu } from './user-menu';
import styles from '../header.module.css';

/**
 * Шапка приложения.
 *
 * Содержит:
 * - Логотип и название системы (слева);
 * - Переключатель темы и меню пользователя (справа).
 *
 * Фиксированная высота: 64px. Контент центрирован вертикально.
 */
export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Factory size={24} aria-hidden="true" />
        <span className={styles.title}>Mini-MES</span>
      </div>
      <div className={styles.actions}>
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
};
