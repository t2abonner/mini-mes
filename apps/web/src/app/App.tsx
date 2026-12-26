import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { ProtectedRoute } from './router/protected-route';
import { PublicRoute } from './router/public-route';
import { Loader } from '../shared/ui';

// Lazy loading страниц
const LoginPage = lazy(() =>
  import('../pages/login/login-page').then((m) => ({ default: m.LoginPage })),
);
const DashboardPage = lazy(() =>
  import('../pages/dashboard/dashboard-page').then((m) => ({ default: m.DashboardPage })),
);
const ShopTaskPage = lazy(() =>
  import('../pages/shop-task/shop-task-page').then((m) => ({ default: m.ShopTaskPage })),
);
const WarehousePage = lazy(() =>
  import('../pages/warehouse/warehouse-page').then((m) => ({ default: m.WarehousePage })),
);
const ForbiddenPage = lazy(() =>
  import('../pages/forbidden/forbidden-page').then((m) => ({ default: m.ForbiddenPage })),
);

export const App = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader label="Загрузка страницы..." />}>
        <Routes>
          {/* Публичный маршрут */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />

          {/* Защищенные маршруты */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredPermission="dashboard.read">
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/shop/tasks/:id"
            element={
              <ProtectedRoute requiredPermission="shop.operate">
                <ShopTaskPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/warehouse"
            element={
              <ProtectedRoute requiredPermission="warehouse.execute">
                <WarehousePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/forbidden"
            element={
              <ProtectedRoute>
                <ForbiddenPage />
              </ProtectedRoute>
            }
          />

          {/* Редирект с корня на dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* 404 - редирект на dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
