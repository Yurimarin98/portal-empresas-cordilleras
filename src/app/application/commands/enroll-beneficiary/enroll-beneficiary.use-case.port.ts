import { EnrollBeneficiaryCommand } from './enroll-beneficiary.command';
import { EnrollBeneficiaryResult } from './enroll-beneficiary.result';

export interface EnrollBeneficiaryUseCase {
  execute(
    command: EnrollBeneficiaryCommand
  ): Promise<EnrollBeneficiaryResult>;
}
