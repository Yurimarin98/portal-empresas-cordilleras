import { RateLimitExceededError } from '../../errors/rate-limit-exceeded.error';
import { SessionAbsoluteLimitError } from '../../errors/session-absolute-limit.error';
import { SessionExpiredError } from '../../errors/session-expired.error';
import { SessionState } from './session-state.model';

describe('SessionState', () => {
  it('should accept valid session', () => {
    const now = new Date();

    const session =
      new SessionState(
        new Date(now.getTime() - 1000),
        new Date(now.getTime() - 1000),
        10
      );

    expect(() =>
      session.validate(now)
    ).not.toThrow();
  });

  it('should throw inactivity error', () => {
    const now = new Date();

    const session =
      new SessionState(
        now,
        new Date(
          now.getTime() - 6 * 60 * 1000
        ),
        0
      );

    expect(() =>
      session.validate(now)
    ).toThrow(SessionExpiredError);
  });

  it('should throw absolute limit error', () => {
    const now = new Date();

    const session =
      new SessionState(
        new Date(
          now.getTime() - 31 * 60 * 1000
        ),
        now,
        0
      );

    expect(() =>
      session.validate(now)
    ).toThrow(
      SessionAbsoluteLimitError
    );
  });

  it('should throw rate limit error', () => {
    const now = new Date();

    const session =
      new SessionState(
        now,
        now,
        60
      );

    expect(() =>
      session.validate(now)
    ).toThrow(
      RateLimitExceededError
    );
  });
});
