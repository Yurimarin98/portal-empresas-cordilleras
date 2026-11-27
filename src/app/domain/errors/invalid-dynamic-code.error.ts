import { DomainError } from './domain.error';

export class InvalidDynamicCodeError extends DomainError {
  constructor(
    public readonly remainingAttempts: 0 | 1 | 2
  ) {
    super(
      'INVALID_DYNAMIC_CODE',
      'Invalid dynamic code'
    );
  }
}
