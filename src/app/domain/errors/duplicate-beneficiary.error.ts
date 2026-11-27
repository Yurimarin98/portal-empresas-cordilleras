import { DomainError } from './domain.error';

export class DuplicateBeneficiaryError extends DomainError {
  constructor() {
    super(
      'DUPLICATE_BENEFICIARY',
      'Beneficiary already enrolled'
    );
  }
}
