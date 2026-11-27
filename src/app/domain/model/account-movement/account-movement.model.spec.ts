import { AccountMovement } from './account-movement.model';

describe('AccountMovement', () => {
  it('should create a valid movement', () => {
    const movement = AccountMovement.create({
      id: 'MOV-1',
      accountingDate: new Date('2026-01-01'),
      timestampUtc: new Date('2026-01-01T10:00:00Z'),
      description: 'Payroll payment',
      reference: 'REF-100',
      entryType: 'CREDIT',
      amount: 1500
    });

    expect(movement.id).toBe('MOV-1');
    expect(movement.amount.getValue()).toBe(1500);
    expect(Object.isFrozen(movement)).toBeTruthy();
  });

  it('should keep original description unchanged', () => {
    const description = '   ORIGINAL TEXT   ';

    const movement = AccountMovement.create({
      id: 'MOV-1',
      accountingDate: new Date(),
      timestampUtc: new Date(),
      description,
      reference: 'REF',
      entryType: 'CREDIT',
      amount: 100
    });

    expect(movement.description).toBe(description);
  });

  it('should return positive amount for credit', () => {
    const movement = AccountMovement.create({
      id: '1',
      accountingDate: new Date(),
      timestampUtc: new Date(),
      description: 'credit',
      reference: 'ref',
      entryType: 'CREDIT',
      amount: 500
    });

    expect(movement.getSignedAmount()).toBe(500);
  });

  it('should return negative amount for debit', () => {
    const movement = AccountMovement.create({
      id: '1',
      accountingDate: new Date(),
      timestampUtc: new Date(),
      description: 'debit',
      reference: 'ref',
      entryType: 'DEBIT',
      amount: 500
    });

    expect(movement.getSignedAmount()).toBe(-500);
  });

  it('should throw when id is empty', () => {
    expect(() =>
      AccountMovement.create({
        id: '',
        accountingDate: new Date(),
        timestampUtc: new Date(),
        description: 'test',
        reference: 'ref',
        entryType: 'CREDIT',
        amount: 100
      })
    ).toThrow();
  });
});
