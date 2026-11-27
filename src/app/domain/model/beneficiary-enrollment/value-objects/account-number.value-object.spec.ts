import { AccountNumberValueObject } from './account-number.value-object';
import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';

describe('AccountNumberValueObject', () => {
  it('should accept 10 digits', () => {
    const account =
      AccountNumberValueObject.create(
        '0001234567'
      );

    expect(account.getValue())
      .toBe('0001234567');
  });

  it('should reject less than 11 digits', () => {
    expect(() =>
      AccountNumberValueObject.create(
        '123'
      )
    ).toThrow(InvalidEnrollmentDataError);
  });

  it('should reject letters', () => {
    expect(() =>
      AccountNumberValueObject.create(
        'ABC12345678'
      )
    ).toThrow(InvalidEnrollmentDataError);
  });
});
