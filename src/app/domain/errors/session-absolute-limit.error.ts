import { DomainError } from './domain.error';

export class SessionAbsoluteLimitError extends DomainError {
  constructor() {
    super(
      'SESSION_ABSOLUTE_LIMIT',
      'Session reached absolute limit'
    );
  }
}
