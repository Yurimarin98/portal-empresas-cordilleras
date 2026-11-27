import { EnrollBeneficiaryInput } from './enroll-beneficiary.input';

export class EnrollBeneficiaryCommand {
  constructor(
    public readonly input: EnrollBeneficiaryInput
  ) {
    Object.freeze(this);
  }
}
