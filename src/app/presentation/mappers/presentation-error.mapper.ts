import { AppError } from '../../application/errors/app-error';
import { StoreError } from '../state/models/store-error.model';

export class PresentationErrorMapper {

  static toStoreError(
    error: AppError
  ): StoreError {

    return {
      code: error.code,
      message: error.message,
      suggestedAction: error.suggestedAction,
      retryAfterSeconds:
      error.retryAfterSeconds,
      remainingAttempts:
      error.remainingAttempts
    };
  }
}
