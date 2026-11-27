import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';

export class AccountMovementAmountValueObject {
  private constructor(
    private readonly value: number
  ) {
    Object.freeze(this);
  }

  static create(
    value: number
  ): AccountMovementAmountValueObject {
    if (!Number.isFinite(value) || value <= 0) {
      throw new InvalidEnrollmentDataError(
        'Amount must be greater than zero'
      );
    }

    return new AccountMovementAmountValueObject(value);
  }

  getValue(): number {
    return this.value;
  }

  equals(
    other: AccountMovementAmountValueObject
  ): boolean {
    return this.value === other.value;
  }
}
