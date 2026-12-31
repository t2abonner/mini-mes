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
