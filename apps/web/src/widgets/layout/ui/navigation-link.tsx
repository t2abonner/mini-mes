import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from '../navigation-link.module.css';

interface NavigationLinkProps {
  /** Целевой путь маршрута. */
  to: string;
  /** Иконка слева от текста. */
  icon?: ReactNode;
  /** Текст ссылки. */
  children: ReactNode;
}

/**
 * Навигационная ссылка для сайдбара.
 *
 * Автоматически определяет активный маршрут через useLocation()
 * и применяет визуальное выделение. Контракт простой:
 * если текущий pathname совпадает с to — ссылка активна.
 */
export const NavigationLink = ({ to, icon, children }: NavigationLinkProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`${styles.link} ${isActive ? styles.active : ''}`}
      aria-current={isActive ? 'page' : undefined}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.label}>{children}</span>
    </Link>
  );
};
