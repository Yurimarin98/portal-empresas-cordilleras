import {InvalidEnrollmentDataError} from '../../../errors/invalid-enrollment-data.error';

export class HolderNameValueObject {
  private constructor(
    private readonly value: string
  ) {
    Object.freeze(this);
  }

  static create(
    value: string
  ): HolderNameValueObject {

    const normalized = value.trim();

    if (
      normalized.length < 3 ||
      normalized.length > 80
    ) {
      throw new InvalidEnrollmentDataError(
        'Holder name length is invalid'
      );
    }

    return new HolderNameValueObject(normalized);
  }

  getValue(): string {
    return this.value;
  }
}
