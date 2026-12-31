import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import type { Location as RouterLocation } from 'react-router-dom';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  FieldError,
} from '../../shared/ui';
import { authApiService } from '../../shared/api/auth-api-service';
import { loginFormSchema } from '@mini-mes/validation';
import type { LoginFormValues } from '@mini-mes/validation';
import { isNormalizedApiError } from '../../shared/api/normalized-error';

/** Форма state, которую передаёт ProtectedRoute при редиректе на /login. */
interface LoginLocationState {
  from?: RouterLocation;
}

/**
 * Страница входа (MM-308).
 *
 * Используем React Hook Form для управления состоянием формы и Zod для валидации.
 * При успешном входе сохраняем сессию в Zustand-стор и делаем редирект
 * на сохранённый путь (или на /dashboard по умолчанию).
 */
export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);

  /**
   * Инициализация формы с резолвером Zod.
   *
   * - resolver: связывает React Hook Form с Zod-схемой
   * - defaultValues: начальные значения полей (пустые строки)
   * - mode: 'onBlur' — валидация при потере фокуса (не на каждом символе)
   */
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      username: '',
      password: '',
    },
    mode: 'onBlur',
  });

  /**
   * Обработчик отправки формы.
   * Вызывается только если валидация прошла успешно.
   */
  const onSubmit = async (data: LoginFormValues) => {
    setServerError(null);
    try {
      await authApiService.login(data);

      // Сессия уже сохранена в сторе через authApiService.login
      // Теперь делаем редирект на сохранённый путь или на дашборд
      const from = (location.state as LoginLocationState | null)?.from;
      const redirectTo = from ? { pathname: from.pathname, search: from.search } : '/dashboard';

      navigate(redirectTo, { replace: true });
    } catch (error) {
      // 1) Прилетело нечто вне контракта интерцептора — страховка.
      if (!isNormalizedApiError(error)) {
        setServerError('Не удалось войти. Попробуйте ещё раз.');
        return;
      }
      // 2) status === undefined → ответа не было вовсе: сервер лежит/недоступен.
      if (error.status === undefined) {
        setServerError('Сервер недоступен. Проверьте, что запущен мок-сервер (npm run dev:api).');
        return;
      }
      // 3) Контрактная ошибка сервера: показываем его же русский текст
      //    («Неверный логин или пароль.» и т.п.).
      setServerError(error.message);
    }
  };

  return (
    <main style={{ margin: '80px auto', maxWidth: 360 }}>
      <Card>
        <CardHeader>
          <CardTitle>Вход в систему</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: 16 }}>
            {/* Поле логина */}
            <div style={{ display: 'grid', gap: 4 }}>
              <label htmlFor="username" style={{ fontSize: 14 }}>
                Логин
              </label>
              <Input
                id="username"
                type="text"
                placeholder="Введите логин"
                invalid={!!errors.username}
                aria-invalid={!!errors.username}
                aria-describedby={errors.username ? 'username-error' : undefined}
                {...register('username')}
              />
              <FieldError id="username-error">{errors.username?.message}</FieldError>
            </div>

            {/* Поле пароля */}
            <div style={{ display: 'grid', gap: 4 }}>
              <label htmlFor="password" style={{ fontSize: 14 }}>
                Пароль
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Введите пароль"
                invalid={!!errors.password}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
                {...register('password')}
              />
              <FieldError id="password-error">{errors.password?.message}</FieldError>
            </div>

            {/* Ошибка от сервера */}
            {serverError && (
              <div
                style={{
                  padding: 12,
                  backgroundColor: 'var(--color-destructive)',
                  color: 'var(--color-text-on-destructive)',
                  borderRadius: 6,
                  fontSize: 14,
                }}
              >
                {serverError}
              </div>
            )}

            {/* Кнопка отправки */}
            <Button type="submit" loading={isSubmitting}>
              Войти
            </Button>

            {/* Демо-подсказка */}
            <div
              style={{
                padding: 12,
                backgroundColor: 'var(--color-surface)',
                borderRadius: 6,
                fontSize: 13,
                color: 'var(--color-text-secondary)',
              }}
            >
              <strong>Демо-аккаунты:</strong>
              <br />
              master / master123 (Мастер смены)
              <br />
              operator / operator123 (Оператор станка)
              <br />
              warehouse / warehouse123 (Кладовщик)
              <br />
              manager / manager123 (Менеджер)
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};
