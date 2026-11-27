import { AliasValueObject } from './alias.value-object';

describe('AliasValueObject', () => {
  it('should create valid alias', () => {
    const alias =
      AliasValueObject.create(
        'Payroll Account'
      );

    expect(alias.getValue())
      .toBe('Payroll Account');
  });

  it('should reject alias shorter than 3 chars', () => {
    expect(() =>
      AliasValueObject.create('AB')
    ).toThrow();
  });

  it('should reject alias longer than 30 chars', () => {
    expect(() =>
      AliasValueObject.create(
        'A'.repeat(31)
      )
    ).toThrow();
  });
});
