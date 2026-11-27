import { AccountMovementAmountValueObject } from './account-movement-amount.value-object';

describe('AccountMovementAmountValueObject', () => {
  it('should create valid amount', () => {
    const amount =
      AccountMovementAmountValueObject.create(100);

    expect(amount.getValue()).toBe(100);
  });

  it('should compare equal values', () => {
    const a =
      AccountMovementAmountValueObject.create(100);

    const b =
      AccountMovementAmountValueObject.create(100);

    expect(a.equals(b)).toBeTruthy();
  });

  it('should reject zero', () => {
    expect(() =>
      AccountMovementAmountValueObject.create(0)
    ).toThrow();
  });

  it('should reject negative amount', () => {
    expect(() =>
      AccountMovementAmountValueObject.create(-1)
    ).toThrow();
  });
});
