import { QueryClient } from '@tanstack/react-query';

/**
 * Глобальный экземпляр QueryClient для всего приложения.
 *
 * Настройки по умолчанию оптимизированы для дашборда MES (док. 6, §15.6):
 * - staleTime: 5 минут. Данные обновляются через Socket.IO в реальном времени,
 *   поэтому агрессивные рефетчи по таймеру (каждые 2 секунды) нам не нужны.
 * - retry: 1. При ошибке сети делаем одну повторную попытку, чтобы не спамить сервер.
 * - refetchOnWindowFocus: false. Отключаем рефетч при возвращении на вкладку,
 *   чтобы не создавать лишнюю нагрузку на мок-сервер и не мешать пользователю.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 минут в миллисекундах
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
