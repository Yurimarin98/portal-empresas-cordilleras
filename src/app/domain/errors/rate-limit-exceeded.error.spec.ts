import { RateLimitExceededError } from './rate-limit-exceeded.error';

describe('RateLimitExceededError', () => {
  it('should expose retryAfterSeconds', () => {
    const error =
      new RateLimitExceededError(60);

    expect(
      error.details.retryAfterSeconds
    ).toBe(60);

    expect(error.code)
      .toBe('LIMITE_FRECUENCIA_SUPERADO');
  });
});
