import { AccountNumberValueObject } from './account-number.value-object';
import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';

describe('AccountNumberValueObject', () => {
  it('should accept 11 digits', () => {
    const account =
      AccountNumberValueObject.create(
        '00012345678'
      );

    expect(account.getValue())
      .toBe('00012345678');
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
