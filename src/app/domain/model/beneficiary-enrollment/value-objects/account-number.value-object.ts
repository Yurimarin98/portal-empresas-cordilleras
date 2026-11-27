import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';

export class AccountNumberValueObject {
  private constructor(
    private readonly value: string
  ) {
    Object.freeze(this);
  }

  static create(
    value: string
  ): AccountNumberValueObject {

    if (!/^\\d{11}$/.test(value)) {
      throw new InvalidEnrollmentDataError(
        'Account number must contain 11 digits'
      );
    }

    return new AccountNumberValueObject(value);
  }

  getValue(): string {
    return this.value;
  }
}
