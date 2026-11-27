import { BeneficiaryEnrollment } from '../model/beneficiary-enrollment/beneficiary-enrollment.model';

export interface BeneficiaryRepository {

  enroll(
    beneficiary: BeneficiaryEnrollment
  ): Promise<void>;
}
