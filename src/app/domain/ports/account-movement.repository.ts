import { AccountMovement } from '../model/account-movement/account-movement.model';
import { AccountMovementSearchCriteria } from '../model/account-movement/types/account-movement-search-criteria.type';
import { PagedResult } from '../types/paged-result.type';

export interface AccountMovementRepository {

  findByAccount(
    criteria: AccountMovementSearchCriteria
  ): Promise<PagedResult<AccountMovement>>;
}
