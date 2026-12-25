import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './shared/api/query-client';
import { App } from './app/App';
import './app/styles/theme.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Не найден контейнер #root: проверьте index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    {/* Оборачиваем всё приложение в провайдер, передавая ему наш инстанс */}
    <QueryClientProvider client={queryClient}>
      <App />

      {/*
        DevTools рендерятся только в режиме разработки.
        import.meta.env.DEV — это флаг Vite, который в продакшен-сборке
        будет равен false, и код DevTools будет полностью вырезан tree-shaking'ом.
      */}
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  </StrictMode>,
);
