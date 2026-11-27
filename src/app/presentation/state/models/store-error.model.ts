export interface StoreError {

  readonly code: string;

  readonly message: string;

  readonly suggestedAction:
    | 'RETRY'
    | 'WAIT_ACCOUNTING_CLOSE'
    | 'LOGIN_AGAIN'
    | 'FIX_DATA';

  readonly retryAfterSeconds?: number;

  readonly remainingAttempts?: number;
}
