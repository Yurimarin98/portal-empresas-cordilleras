import {DomainError} from './domain.error';

export class AccountingCloseError extends DomainError {
  constructor(
    private readonly retryAfterSeconds: number
  ) {
    super(
      'CORE_EN_CIERRE',
      `Operación no disponible debido al cierre contable. Intente en ${retryAfterSeconds} segundos.`,
      {retryAfterSeconds}
    );
  }
}
