import { DomainError } from './domain.error';

export class DuplicateBeneficiaryError extends DomainError {
  constructor() {
    super(
      'BENEFICIARIO_EXISTE',
      'Beneficiario ya existe'
    );
  }
}
