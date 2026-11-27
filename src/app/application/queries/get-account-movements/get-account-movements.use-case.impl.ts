import { AccountMovementRepository } from '../../../domain/ports/account-movement.repository';
import { GetAccountMovementsQuery } from './get-account-movements.query';
import { GetAccountMovementsResult } from './get-account-movements.result';
import { GetAccountMovementsUseCase } from './get-account-movements.use-case.port';
import { AccountMovementQueryMapper } from '../../mappers/account-movement-query.mapper';

export class GetAccountMovementsUseCaseImpl
  implements GetAccountMovementsUseCase {

  constructor(
    private readonly repository: AccountMovementRepository
  ) {}

  async execute(
    query: GetAccountMovementsQuery
  ): Promise<GetAccountMovementsResult> {

    const criteria =
      AccountMovementQueryMapper.toCriteria(
        query.input
      );

    const result =
      await this.repository.findByAccount(
        criteria
      );

    return {
      movements: result.items,
      nextCursor: result.nextCursor,
      total: result.items.length
    };
  }
}
