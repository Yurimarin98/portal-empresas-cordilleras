import {DomainError} from '../../domain/errors/domain.error';
import {AppError} from '../errors/app-error';

export class AppErrorMapper {

  static toAppError(
    error: unknown
  ): AppError {
    if (error instanceof DomainError) {

      switch (error.code) {

        case "BENEFICIARIO_EXISTE":
          return {
            code: error.code,
            message: error.message,
            suggestedAction: "FIX_DATA"
          };

        case "CLAVE_DINAMICA_INVALIDA":
          return {
            code: error.code,
            message: error.message,
            suggestedAction: "RETRY",
            remainingAttempts: error.details.remainingAttempts
          }
        case "CORE_EN_CIERRE":
          return {
            code: error.code,
            message: error.message,
            suggestedAction: "WAIT_ACCOUNTING_CLOSE",
            retryAfterSeconds: error.details.retryAfterSeconds
          }

        case "LIMITE_FRECUENCIA_SUPERADO":
          return {
            code: error.code,
            message: error.message,
            suggestedAction: "LOGIN_AGAIN",
            retryAfterSeconds: error.details.retryAfterSeconds
          }

        default:
          return {
            code: error.code,
            message: error.message,
            suggestedAction: "FIX_DATA"
          };
      }
    }

    return {
      code: "UNEXPECTED",
      message: "Unexpected error",
      suggestedAction: "RETRY"
    };
  }
}
