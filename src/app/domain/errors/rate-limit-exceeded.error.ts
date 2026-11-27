import { DomainError } from './domain.error';

export class RateLimitExceededError extends DomainError {
  constructor(
    public readonly retryAfterSeconds: number
  ) {
    super(
      'RATE_LIMIT_EXCEEDED',
      'Too many requests'
    );
  }
}
