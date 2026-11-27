import { DomainError } from './domain.error';

export class AccountingCloseError extends DomainError {
  constructor() {
    super(
      'ACCOUNTING_CLOSE',
      'Operation not available due to accounting close'
    );
  }
}
