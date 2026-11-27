export interface BeneficiaryFormModel {

  documentType:
    | 'CC'
    | 'CE'
    | 'NIT';

  documentNumber: string;

  holderName: string;

  bankCode: string;

  accountType:
    | 'SAVINGS'
    | 'CHECKING';

  accountNumber: string;

  alias: string;

  dynamicCode: string;
}
