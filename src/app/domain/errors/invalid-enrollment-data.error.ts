import { DomainError } from './domain.error';

export class InvalidEnrollmentDataError extends DomainError {
  constructor(message: string, details?: unknown) {
    super('INVALID_ENROLLMENT_DATA', message, details);
  }
}
