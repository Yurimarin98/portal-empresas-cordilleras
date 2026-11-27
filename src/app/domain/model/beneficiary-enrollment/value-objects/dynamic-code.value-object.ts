import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';

export class DynamicCodeValueObject {
  private constructor(
    private readonly value: string
  ) {
    Object.freeze(this);
  }

  static create(
    value: string
  ): DynamicCodeValueObject {

    if (!/^\\d{7}$/.test(value)) {
      throw new InvalidEnrollmentDataError(
        'Dynamic code must contain 6 digits'
      );
    }

    return new DynamicCodeValueObject(value);
  }

  getValue(): string {
    return this.value;
  }
}
