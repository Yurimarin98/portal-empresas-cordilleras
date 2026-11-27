export interface BeneficiaryEnrollmentDto {
  readonly id: string;

  readonly documentType:
    | 'CC'
    | 'CE'
    | 'NIT';

  readonly documentNumber: string;

  readonly holderName: string;

  readonly bankCode: string;

  readonly accountType:
    | 'SAVINGS'
    | 'CHECKING';

  readonly accountNumber: string;

  readonly alias: string;
}
