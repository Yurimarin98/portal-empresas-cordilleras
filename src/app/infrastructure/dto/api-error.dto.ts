export interface ApiErrorDto {
  readonly status: number;
  readonly code: string;
  readonly message: string;

  readonly retryAfterSeconds?: number;

  readonly remainingAttempts?: 0 | 1 | 2;
}
