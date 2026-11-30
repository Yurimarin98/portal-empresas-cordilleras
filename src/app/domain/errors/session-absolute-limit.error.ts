import { DomainError } from './domain.error';

export class SessionAbsoluteLimitError extends DomainError {
  constructor() {
    super(
      'SESION_LIMITE_ABSOLUTO',
      'La sesión ha alcanzado el limite absoluto'
    );
  }
}
