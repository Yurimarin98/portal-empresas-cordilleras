import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';
import { DocumentType } from '../types/document-type.type';

export class DocumentNumberValueObject {
  private constructor(
    private readonly value: string
  ) {
    Object.freeze(this);
  }

  static create(
    value: string,
    type: DocumentType
  ): DocumentNumberValueObject {

    switch (type) {
      case 'CC':
        if (!/^\\d{6,10}$/.test(value)) {
          throw new InvalidEnrollmentDataError(
            'Invalid CC document'
          );
        }
        break;

      case 'CE':
        if (!/^[A-Za-z0-9]{6,12}$/.test(value)) {
          throw new InvalidEnrollmentDataError(
            'Invalid CE document'
          );
        }
        break;

      case 'NIT':
        if (!/^\\d{10}$/.test(value)) {
          throw new InvalidEnrollmentDataError(
            'Invalid NIT document'
          );
        }
        break;
    }

    return new DocumentNumberValueObject(value);
  }

  getValue(): string {
    return this.value;
  }

  equals(
    other: DocumentNumberValueObject
  ): boolean {
    return this.value === other.value;
  }
}
