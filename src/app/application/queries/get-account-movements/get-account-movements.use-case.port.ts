import { GetAccountMovementsQuery } from './get-account-movements.query';
import { GetAccountMovementsResult } from './get-account-movements.result';

export interface GetAccountMovementsUseCase {
  execute(
    query: GetAccountMovementsQuery
  ): Promise<GetAccountMovementsResult>;
}
