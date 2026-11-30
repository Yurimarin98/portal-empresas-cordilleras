import {Injectable} from '@angular/core';

import {AccountMovementRepository} from '../../domain/ports/account-movement.repository';
import {BeneficiaryRepository} from '../../domain/ports/beneficiary.repository';
import {SessionGateway} from '../../domain/ports/session.gateway';

import {AccountMovement} from '../../domain/model/account-movement/account-movement.model';
import {BeneficiaryEnrollment} from '../../domain/model/beneficiary-enrollment/beneficiary-enrollment.model';

import {PagedResult} from '../../domain/types/paged-result.type';

import {
  AccountMovementSearchCriteria
} from '../../domain/model/account-movement/types/account-movement-search-criteria.type';

import {HttpErrorMapper} from '../mappers/http-error.mapper';

import {AccountMovementDtoMapper} from '../mappers/account-movement-dto.mapper';

import {
  DEFAULT_SCENARIOS,
  SimulatedApiScenarios
}
  from './simulated-api-scenarios';


@Injectable()
export class SimulatedBankingApiAdapter
  implements AccountMovementRepository,
    BeneficiaryRepository,
    SessionGateway {

  private readonly enrolled =
    new Set<string>();

  private readonly sessionCalls: number[] =
    [];

  readonly scenarios:
    SimulatedApiScenarios = {
    ...DEFAULT_SCENARIOS
  };

  private readonly movements:
    AccountMovement[] = [];

  constructor() {
    this.seedMovements();
  }

  private seedMovements(): void {
    const criteria: AccountMovementSearchCriteria = {
      "accountId": "00012345678",
      "from": new Date(2026, 10, 1),
      "to": new Date(2026, 10, 30),
      "limit": 200
    }

    this.generateMovements(criteria)
  }

  async findByAccount(
    criteria: AccountMovementSearchCriteria
  ): Promise<PagedResult<AccountMovement>> {

    this.validateScenarioErrors();

    await this.simulateLatency(
      !!criteria.textFilter
    );

    const filtered =
      this.applyFilters(
        criteria
      );

    const offset =
      Number(criteria.cursor ?? '0');

    const limit =
      criteria.limit;

    const page =
      filtered.slice(
        offset,
        offset + limit
      );

    return {
      items: page,
      nextCursor:
        offset + limit < filtered.length
          ? String(offset + limit)
          : undefined
    };
  }

  async enroll(
    beneficiary: BeneficiaryEnrollment
  ): Promise<void> {

    this.validateScenarioErrors();

    if (
      this.scenarios.duplicateBeneficiary
    ) {
      throw HttpErrorMapper.toDomain({
        status: 409,
        code: 'DUPLICATE',
        message: 'hidden'
      });
    }

    if (
      this.scenarios.invalidDynamicCode
    ) {
      throw HttpErrorMapper.toDomain({
        status: 422,
        code: 'INVALID_CODE',
        message: 'hidden',
        remainingAttempts: 1
      });
    }

    this.enrolled.add(
      beneficiary.id
    );

    await this.simulateLatency(false);
  }

  async extendSession(): Promise<number> {

    const now = Date.now();

    this.sessionCalls.push(now);

    this.removeExpiredCalls(now);

    if (
      this.sessionCalls.length > 60 || this.scenarios.rateLimitExceeded
    ) {
      throw HttpErrorMapper.toDomain({
        status: 429,
        code: 'RATE_LIMIT',
        message: 'hidden',
        retryAfterSeconds: 60
      });
    }

    await this.simulateLatency(false);

    return 300;
  }

  private removeExpiredCalls(
    now: number
  ): void {

    const threshold =
      now - 60_000;

    while (
      this.sessionCalls.length &&
      this.sessionCalls[0] < threshold
      ) {
      this.sessionCalls.shift();
    }
  }

  private validateScenarioErrors(): void {

    if (
      this.scenarios.accountingClose
    ) {
      throw HttpErrorMapper.toDomain({
        status: 503,
        code: '',
        message: '',
        retryAfterSeconds: 120
      });
    }

    if (
      this.scenarios.sessionExpired
    ) {
      throw HttpErrorMapper.toDomain({
        status: 401,
        code: '',
        message: ''
      });
    }

    if (
      this.scenarios.absoluteSessionLimit
    ) {
      throw HttpErrorMapper.toDomain({
        status: 408,
        code: '',
        message: ''
      });
    }
  }

  private async simulateLatency(
    slowSearch: boolean
  ): Promise<void> {

    const delay =
      slowSearch
        ? 900
        : (
          380 +
          Math.floor(
            Math.random() * 70
          )
        );

    await new Promise(
      resolve =>
        setTimeout(resolve, delay)
    );
  }

  private generateMovements(
    criteria: AccountMovementSearchCriteria
  ): void {

    this.movements.push(
      AccountMovementDtoMapper.toDomain({
        "id": "m-000001",
        "fechaContable": "2026-11-03",
        "fechaHora": "2026-11-03T13:42:10Z",
        "descripcion": "PSE CONJUNTO RESIDENCIAL LOS ALMENDROS",
        "referencia": "700214558930",
        "naturaleza": "C",
        "monto": "1250000.00"
      }));

    this.movements.push(
      AccountMovementDtoMapper.toDomain({
        "id": "m-000002",
        "fechaContable": "2026-11-03",
        "fechaHora": "2026-11-03T15:05:44Z",
        "descripcion": "COMISION RECAUDO PSE OCTUBRE",
        "referencia": "000000004471",
        "naturaleza": "D",
        "monto": "384500.00"
      }));

    this.movements.push(
      AccountMovementDtoMapper.toDomain({
        "id": "m-000003",
        "fechaContable": "2026-11-04",
        "fechaHora": "2026-11-04T01:12:03Z",
        "descripcion": "CORRESPONSAL SOACHA",
        "referencia": "700214559102",
        "naturaleza": "C",
        "monto": "86300.00"
      }));

    this.movements.push(
      AccountMovementDtoMapper.toDomain({
        "id": "m-000004",
        "fechaContable": "2026-11-04",
        "fechaHora": "2026-11-04T14:20:51Z",
        "descripcion": "PSE <img src=x onerror=alert(1)> ACUEDUCTO",
        "referencia": "700214559877",
        "naturaleza": "C",
        "monto": "412900.50"
      }));

    this.movements.push(
      AccountMovementDtoMapper.toDomain({
        "id": "m-000005",
        "fechaContable": "2026-11-05",
        "fechaHora": "2026-11-05T16:00:00Z",
        "descripcion": "TRASLADO A CUENTA CORRIENTE 00198877001",
        "referencia": "000000004502",
        "naturaleza": "D",
        "monto": "95000000.00"
      }));

    for (
      let

        index = 0;

      index < 59_995;

      index++
    ) {

      const
        credit =
          Math.random() < 0.92;

      const
        monto: string =
          credit
            ? (
              15000 +
              Math.random() *
              4785000
            ).toString()
            : (
              5000 +
              Math.random() *
              350000
            ).toString();

      const
        day =
          1 +
          Math.floor(
            Math.random() * 28
          );

      const
        fechaContable =
          new Date(
            criteria.from.getFullYear(),
            criteria.from.getMonth(),
            day
          );

      let
        descripcion =
          credit
            ? 'TRANSFER RECEIVED'
            : 'ACCOUNT COMMISSION';

      if (
        credit

        &&
        index
        >
        0
        &&
        index
        %
        2000
        ===
        0
      ) {
        descripcion =
          'TRANSFER RECEIVED ★ VIP #SPECIAL';
      }

      this.movements.push(
        AccountMovementDtoMapper.toDomain({
          id: crypto.randomUUID(),

          fechaContable:
            fechaContable.toISOString(),

          fechaHora:
            fechaContable.toISOString(),

          descripcion,

          referencia:
            this.generateReference(),

          naturaleza:
            credit
              ? 'C'
              : 'D',

          monto
        })
      );
    }
  }

  private generateReference()
    :
    string {

    return String(
      Math.floor(
        100000000000 +
        Math.random() *
        900000000000
      )
    );
  }

  private applyFilters(
    criteria
    :
    AccountMovementSearchCriteria
  ):
    AccountMovement[] {

    return this.movements.filter(
      movement => {

        const date =
          movement.accountingDate
            .getTime();

        const insideRange =
          date >=
          criteria.from.getTime()
          &&
          date <=
          criteria.to.getTime();

        if (!insideRange) {
          return false;
        }

        if (
          !criteria.textFilter
        ) {
          return true;
        }
        const search =
          criteria.textFilter
            .toLowerCase();

        return (
          movement.description
            .toLowerCase()
            .includes(search)
          ||
          movement.reference
            .toLowerCase()
            .includes(search)
        );
      }
    );
  }
}
