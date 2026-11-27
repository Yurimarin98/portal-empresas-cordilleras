import { AccountMovement } from '../../domain/model/account-movement/account-movement.model';

import { AccountMovementDto } from '../dto/account-movement.dto';

export class AccountMovementDtoMapper {

  static toDomain(
    dto: AccountMovementDto
  ): AccountMovement {

    return AccountMovement.create({
      id: dto.id,
      accountingDate: new Date(
        dto.accountingDate
      ),
      timestampUtc: new Date(
        dto.timestampUtc
      ),
      description: dto.description,
      reference: dto.reference,
      entryType: dto.entryType,
      amount: dto.amount
    });
  }
}
