/**
 * Форма ошибки, с которой отклоняет запрос axios-интерцептор
 * (см. axios-instance.ts): это plain-объект, а не экземпляр Error.
 * Guard позволяет отличить «контрактную» ошибку от любого неожиданного значения.
 */
export interface NormalizedApiError {
  status: number | undefined;
  errorCode: string;
  message: string;
}

export const isNormalizedApiError = (error: unknown): error is NormalizedApiError =>
  typeof error === 'object' &&
  error !== null &&
  'errorCode' in error &&
  'message' in error &&
  typeof (error as NormalizedApiError).message === 'string';

/**
 * Признак инфраструктурного сбоя: ответа не было вовсе (status === undefined)
 * ИЛИ ответ пришёл без конверта API (§8.5) — интерцептор помечает такие
 * errorCode 'UNKNOWN_ERROR'. В dev так отвечает Vite-прокси (500 с пустым
 * телом), когда мок-сервер не запущен; в проде — nginx (502/503 с HTML).
 */
export const isInfrastructureError = (error: NormalizedApiError): boolean =>
  error.status === undefined || error.errorCode === 'UNKNOWN_ERROR';
