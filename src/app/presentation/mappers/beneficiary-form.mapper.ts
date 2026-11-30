import { EnrollBeneficiaryCommand }
  from '../../application/commands/enroll-beneficiary/enroll-beneficiary.command';

import { BeneficiaryFormModel }
  from '../pages/beneficiary-enrollment-page/beneficiary-form.model';
import {DocumentType} from '../../domain/model/beneficiary-enrollment/types/document-type.type';

export class BeneficiaryFormMapper {

  static toCommand(
    form: BeneficiaryFormModel
  ): EnrollBeneficiaryCommand {

    return new EnrollBeneficiaryCommand({
      documentType:
      form.documentType as DocumentType,

      documentNumber:
      form.documentNumber,

      holderName:
      form.holderName,

      bankCode:
      form.bankCode,

      accountType:
      form.accountType,

      accountNumber:
      form.accountNumber,

      alias:
      form.alias,

      dynamicCode:
      form.dynamicCode
    });
  }
}
