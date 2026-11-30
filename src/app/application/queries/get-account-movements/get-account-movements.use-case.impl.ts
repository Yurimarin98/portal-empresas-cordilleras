import { AccountMovementRepository } from '../../../domain/ports/account-movement.repository';
import { GetAccountMovementsQuery } from './get-account-movements.query';
import { GetAccountMovementsResult } from './get-account-movements.result';
import { GetAccountMovementsUseCase } from './get-account-movements.use-case.port';
import { AccountMovementQueryMapper } from '../../mappers/account-movement-query.mapper';
import {err, ok, Result} from '../../types/result.type';
import {AppError} from '../../errors/app-error';
import {AppErrorMapper} from '../../mappers/app-error.mapper';

export class GetAccountMovementsUseCaseImpl
  implements GetAccountMovementsUseCase {

  constructor(
    private readonly repository: AccountMovementRepository
  ) {}

  async execute(
    query: GetAccountMovementsQuery
  ): Promise<Result<GetAccountMovementsResult, AppError>> {
    try {
    const criteria =
      AccountMovementQueryMapper.toCriteria(
        query.input
      );

    const result =
      await this.repository.findByAccount(
        criteria
      );

    return ok({
      movements: result.items,
      nextCursor: result.nextCursor,
      total: result.items.length
    });
  } catch (error: unknown) {
    return err(AppErrorMapper.toAppError(error))

  }
  }
}
