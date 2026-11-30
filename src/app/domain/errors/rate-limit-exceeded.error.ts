import {DomainError} from './domain.error';

export class RateLimitExceededError extends DomainError {
  constructor(
    private readonly retryAfterSeconds: number
  ) {
    super(
      'LIMITE_FRECUENCIA_SUPERADO',
      'Demasiadas solicitudes. Inicie sesión nuevamente',
      {retryAfterSeconds}
    );
  }
}
