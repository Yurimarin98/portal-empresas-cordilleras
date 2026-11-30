import { DomainError } from './domain.error';

export class SessionExpiredError extends DomainError {
  constructor() {
    super(
      'SESSION_CADUCADA',
      'La sesión ha caducado debido a inactividad'
    );
  }
}
