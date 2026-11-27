import { MovementQueryError } from '../../../errors/movement-query.error';

export class AccountMovementSearchCriteria {

  private constructor(
    public readonly accountId: string,
    public readonly from: Date,
    public readonly to: Date,
    public readonly textFilter?: string,
    public readonly cursor?: string,
    public readonly limit = 50
  ) {
    Object.freeze(this);
  }

  static create(
    params: {
      accountId: string;
      from: Date;
      to: Date;
      textFilter?: string;
      cursor?: string;
      limit?: number;
    }
  ): AccountMovementSearchCriteria {

    if (
      params.textFilter &&
      params.textFilter.trim().length < 3
    ) {
      throw new MovementQueryError(
        'Text filter must have at least 3 characters'
      );
    }

    return new AccountMovementSearchCriteria(
      params.accountId,
      params.from,
      params.to,
      params.textFilter,
      params.cursor,
      params.limit ?? 50
    );
  }
}
