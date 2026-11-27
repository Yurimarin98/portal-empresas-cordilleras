import { MovementQueryError } from '../../../errors/movement-query.error';
import { AccountMovementSearchCriteria } from './account-movement-search-criteria.type';

describe('AccountMovementSearchCriteria', () => {
  it('should create without text filter', () => {
    const criteria =
      AccountMovementSearchCriteria.create({
        accountId: 'ACC-1',
        from: new Date('2026-01-01'),
        to: new Date('2026-01-31')
      });

    expect(criteria.accountId)
      .toBe('ACC-1');
  });

  it('should create with text filter >= 3 chars', () => {
    const criteria =
      AccountMovementSearchCriteria.create({
        accountId: 'ACC-1',
        from: new Date(),
        to: new Date(),
        textFilter: 'pay'
      });

    expect(criteria.textFilter)
      .toBe('pay');
  });

  it('should reject filter shorter than 3 chars', () => {
    expect(() =>
      AccountMovementSearchCriteria.create({
        accountId: 'ACC-1',
        from: new Date(),
        to: new Date(),
        textFilter: 'ab'
      })
    ).toThrow(
      MovementQueryError
    );
  });
});
