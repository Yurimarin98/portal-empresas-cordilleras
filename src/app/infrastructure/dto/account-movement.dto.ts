export interface AccountMovementDto {
  readonly id: string;

  readonly accountingDate: string;

  readonly timestampUtc: string;

  readonly description: string;

  readonly reference: string;

  readonly entryType:
    | 'CREDIT'
    | 'DEBIT';

  readonly amount: number;
}
