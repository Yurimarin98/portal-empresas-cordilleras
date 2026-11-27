import { InvalidEnrollmentDataError } from '../../errors/invalid-enrollment-data.error';
import { AccountMovementEntryType } from './types/account-movement-entry-type.type';
import { AccountMovementAmountValueObject } from './value-objects/account-movement-amount.value-object';

export interface AccountMovementProps {
  id: string;
  accountingDate: Date;
  timestampUtc: Date;
  description: string;
  reference: string;
  entryType: AccountMovementEntryType;
  amount: number;
}

export class AccountMovement {
  private constructor(
    public readonly id: string,
    public readonly accountingDate: Date,
    public readonly timestampUtc: Date,
    public readonly description: string,
    public readonly reference: string,
    public readonly entryType: AccountMovementEntryType,
    public readonly amount: AccountMovementAmountValueObject
  ) {
    Object.freeze(this);
  }

  static create(
    props: AccountMovementProps
  ): AccountMovement {

    if (!props.id.trim()) {
      throw new InvalidEnrollmentDataError(
        'Movement id is required'
      );
    }

    return new AccountMovement(
      props.id,
      props.accountingDate,
      props.timestampUtc,
      props.description,
      props.reference,
      props.entryType,
      AccountMovementAmountValueObject.create(
        props.amount
      )
    );
  }

  getSignedAmount(): number {
    const amount = this.amount.getValue();

    return this.entryType === 'CREDIT'
      ? amount
      : amount * -1;
  }
}
