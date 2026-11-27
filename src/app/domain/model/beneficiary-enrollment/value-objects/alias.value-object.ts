import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';

export class AliasValueObject {
  private constructor(
    private readonly value: string
  ) {
    Object.freeze(this);
  }

  static create(
    value: string
  ): AliasValueObject {

    const normalized = value.trim();

    if (
      normalized.length < 3 ||
      normalized.length > 30
    ) {
      throw new InvalidEnrollmentDataError(
        'Alias length is invalid'
      );
    }

    return new AliasValueObject(normalized);
  }

  getValue(): string {
    return this.value;
  }
}
