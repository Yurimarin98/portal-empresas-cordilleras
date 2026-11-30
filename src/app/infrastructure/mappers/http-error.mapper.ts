import {AccountingCloseError} from '../../domain/errors/accounting-close.error';
import {DuplicateBeneficiaryError} from '../../domain/errors/duplicate-beneficiary.error';
import {InvalidDynamicCodeError} from '../../domain/errors/invalid-dynamic-code.error';
import {InvalidEnrollmentDataError} from '../../domain/errors/invalid-enrollment-data.error';
import {RateLimitExceededError} from '../../domain/errors/rate-limit-exceeded.error';
import {SessionAbsoluteLimitError} from '../../domain/errors/session-absolute-limit.error';
import {SessionExpiredError} from '../../domain/errors/session-expired.error';

import {ApiErrorDto} from '../dto/api-error.dto';

export class HttpErrorMapper {

  static toDomain(
    error: ApiErrorDto
  ): Error {

    switch (error.status) {

      case 400:
        return new InvalidEnrollmentDataError(
          'Invalid request'
        );

      case 401:
        return new SessionExpiredError();

      case 408:
        return new SessionAbsoluteLimitError();

      case 409:
        return new DuplicateBeneficiaryError();

      case 422:
        return new InvalidDynamicCodeError(
          error.remainingAttempts ?? 0
        );

      case 429:
        return new RateLimitExceededError(
          error.retryAfterSeconds ?? 60
        );

      case 503:
        return new AccountingCloseError(error.retryAfterSeconds ?? 60);

      default:
        return new InvalidEnrollmentDataError(
          'Unexpected operation error'
        );
    }
  }
}
