import { GetAccountMovementsQuery } from './get-account-movements.query';
import { GetAccountMovementsResult } from './get-account-movements.result';
import {AppError} from '../../errors/app-error';
import {Result} from '../../types/result.type';

export interface GetAccountMovementsUseCase {
  execute(
    query: GetAccountMovementsQuery
  ): Promise<Result<GetAccountMovementsResult, AppError>>;
}
