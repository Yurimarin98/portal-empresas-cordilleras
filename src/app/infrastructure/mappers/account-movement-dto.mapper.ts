import { AccountMovement } from '../../domain/model/account-movement/account-movement.model';

import { AccountMovementDto } from '../dto/account-movement.dto';
import {AccountMovementEntryType} from '../../domain/model/account-movement/types/account-movement-entry-type.type';

export class AccountMovementDtoMapper {

  static toDomain(
    dto: AccountMovementDto
  ): AccountMovement {

    return AccountMovement.create({
      id: dto.id,
      accountingDate: new Date(
        dto.fechaContable
      ),
      timestampUtc: new Date(
        dto.fechaHora
      ),
      description: dto.descripcion,
      reference: dto.referencia,
      entryType: dto.naturaleza == "C" ? "CREDIT" : "DEBIT",
      amount: Number(dto.monto)
    });
  }
}
