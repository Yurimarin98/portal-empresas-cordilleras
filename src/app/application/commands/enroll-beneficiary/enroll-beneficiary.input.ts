import { AccountType } from '../../../domain/model/beneficiary-enrollment/types/account-type.type';
import { DocumentType } from '../../../domain/model/beneficiary-enrollment/types/document-type.type';

export interface EnrollBeneficiaryInput {
  documentType: DocumentType;
  documentNumber: string;
  holderName: string;
  bankCode: string;
  accountType: AccountType;
  accountNumber: string;
  alias: string;
  dynamicCode: string;
}
