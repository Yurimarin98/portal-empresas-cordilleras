import { AccountMovementSearchCriteria } from '../../domain/model/account-movement/types/account-movement-search-criteria.type';
import { GetAccountMovementsInput } from '../queries/get-account-movements/get-account-movements.input';

export class AccountMovementQueryMapper {
  static toCriteria(
    input: GetAccountMovementsInput
  ): AccountMovementSearchCriteria {

    return AccountMovementSearchCriteria.create({
      accountId: input.accountNumber,
      from: input.fromDate,
      to: input.toDate,
      textFilter: input.searchText,
      cursor: input.cursor,
      limit: input.limit
    });
  }
}
