export interface AppError {
  readonly code: string;
  readonly message: string;

  readonly retryAfterSeconds?: number;

  readonly remainingAttempts?: number;

  readonly suggestedAction:
    | 'RETRY'
    | 'WAIT_ACCOUNTING_CLOSE'
    | 'LOGIN_AGAIN'
    | 'FIX_DATA';
}
