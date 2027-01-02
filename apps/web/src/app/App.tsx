import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { ProtectedRoute } from './router/protected-route';
import { PublicRoute } from './router/public-route';
import { Loader } from '../shared/ui';
import { Layout } from '../widgets/layout';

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
          {/* Публичный маршрут — без лэйаута */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          {/* Защищенные маршруты — с лэйаутом */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredPermission="dashboard.read">
                <Layout>
                  <DashboardPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/shop/tasks/:id"
            element={
              <ProtectedRoute requiredPermission="shop.operate">
                <Layout>
                  <ShopTaskPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/warehouse"
            element={
              <ProtectedRoute requiredPermission="warehouse.execute">
                <Layout>
                  <WarehousePage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/forbidden"
            element={
              <ProtectedRoute>
                <Layout>
                  <ForbiddenPage />
                </Layout>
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
