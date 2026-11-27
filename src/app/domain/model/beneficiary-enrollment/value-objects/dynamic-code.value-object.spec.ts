import { DynamicCodeValueObject } from './dynamic-code.value-object';
import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';

describe('DynamicCodeValueObject', () => {
  it('should accept 6 digits', () => {
    const code =
      DynamicCodeValueObject.create(
        '123456'
      );

    expect(code.getValue())
      .toBe('123456');
  });

  it('should reject less than 6 digits', () => {
    expect(() =>
      DynamicCodeValueObject.create(
        '12345'
      )
    ).toThrow(InvalidEnrollmentDataError);
  });

  it('should reject alphanumeric values', () => {
    expect(() =>
      DynamicCodeValueObject.create(
        '12A456'
      )
    ).toThrow(InvalidEnrollmentDataError);
  });
});
