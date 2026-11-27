import { HolderNameValueObject } from './holder-name.value-object';

describe('HolderNameValueObject', () => {
  it('should accept valid holder name', () => {
    const value =
      HolderNameValueObject.create(
        'John Doe'
      );

    expect(value.getValue())
      .toBe('John Doe');
  });

  it('should reject short name', () => {
    expect(() =>
      HolderNameValueObject.create('AB')
    ).toThrow();
  });

  it('should reject name longer than 80 chars', () => {
    expect(() =>
      HolderNameValueObject.create(
        'A'.repeat(81)
      )
    ).toThrow();
  });
});
