import { RateLimitExceededError } from './rate-limit-exceeded.error';

describe('RateLimitExceededError', () => {
  it('should expose retryAfterSeconds', () => {
    const error =
      new RateLimitExceededError(60);

    expect(
      error.retryAfterSeconds
    ).toBe(60);

    expect(error.code)
      .toBe('RATE_LIMIT_EXCEEDED');
  });
});
