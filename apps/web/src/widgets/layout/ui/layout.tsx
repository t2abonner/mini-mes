import type { ReactNode } from 'react';
import { Header } from './header';
import { Sidebar } from './sidebar';
import styles from '../layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Корневой лэйаут приложения.
 *
 * Структура:
 * ┌─────────────────────────┐
 * │       Header (64px)     │
 * ├──────────┬──────────────┤
 * │ Sidebar  │   Main       │
 * │ (240px)  │   (flex: 1)  │
 * └──────────┴──────────────┘
 *
 * Main занимает всё оставшееся пространство через flex: 1.
 * Прокрутка контента — внутри Main, а не всей страницы.
 */
export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.body}>
        <Sidebar />
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
};
