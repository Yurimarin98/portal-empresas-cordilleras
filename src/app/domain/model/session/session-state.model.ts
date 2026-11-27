import { RateLimitExceededError } from '../../errors/rate-limit-exceeded.error';
import { SessionAbsoluteLimitError } from '../../errors/session-absolute-limit.error';
import { SessionExpiredError } from '../../errors/session-expired.error';
import { SessionPolicy } from './session-policy';

export class SessionState {

  constructor(
    public readonly createdAt: Date,
    public readonly lastActivityAt: Date,
    public readonly requestsInCurrentMinute: number
  ) {
    Object.freeze(this);
  }

  validate(now: Date): void {

    const inactivityMinutes =
      (now.getTime() -
        this.lastActivityAt.getTime()) /
      60000;

    if (
      inactivityMinutes >
      SessionPolicy.INACTIVITY_TIMEOUT_MINUTES
    ) {
      throw new SessionExpiredError();
    }

    const durationMinutes =
      (now.getTime() -
        this.createdAt.getTime()) /
      60000;

    if (
      durationMinutes >
      SessionPolicy.ABSOLUTE_TIMEOUT_MINUTES
    ) {
      throw new SessionAbsoluteLimitError();
    }

    if (
      this.requestsInCurrentMinute >=
      SessionPolicy.MAX_REQUESTS_PER_MINUTE
    ) {
      throw new RateLimitExceededError(60);
    }
  }
}
