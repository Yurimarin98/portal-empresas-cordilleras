import { DomainError } from './domain.error';

export class InvalidDynamicCodeError extends DomainError {
  constructor(
    private readonly remainingAttempts: 0 | 1 | 2
  ) {
    super(
      'CLAVE_DINAMICA_INVALIDA',
      'Clave dinámica invalida',
      { remainingAttempts }
    );
  }
}
