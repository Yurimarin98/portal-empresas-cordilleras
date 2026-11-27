import {
  BeneficiaryEnrollment,
  BeneficiaryEnrollmentProps
} from '../../domain/model/beneficiary-enrollment/beneficiary-enrollment.model';

import { EnrollBeneficiaryInput } from '../commands/enroll-beneficiary/enroll-beneficiary.input';

export class BeneficiaryEnrollmentMapper {

  static toDomain(
    id: string,
    input: EnrollBeneficiaryInput
  ): BeneficiaryEnrollment {

    const props: BeneficiaryEnrollmentProps = {
      id,
      documentType: input.documentType,
      documentNumber: input.documentNumber,
      holderName: input.holderName,
      bankCode: input.bankCode,
      accountType: input.accountType,
      accountNumber: input.accountNumber,
      alias: input.alias,
      dynamicCode: input.dynamicCode
    };

    return BeneficiaryEnrollment.create(props);
  }
}
