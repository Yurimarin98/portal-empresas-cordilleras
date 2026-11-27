import { InjectionToken } from '@angular/core';

import { AccountMovementRepository } from '../../domain/ports/account-movement.repository';

import { BeneficiaryRepository } from '../../domain/ports/beneficiary.repository';

import { SessionGateway } from '../../domain/ports/session.gateway';

export const ACCOUNT_MOVEMENT_REPOSITORY =
  new InjectionToken<AccountMovementRepository>(
    'ACCOUNT_MOVEMENT_REPOSITORY'
  );

export const BENEFICIARY_REPOSITORY =
  new InjectionToken<BeneficiaryRepository>(
    'BENEFICIARY_REPOSITORY'
  );

export const SESSION_GATEWAY =
  new InjectionToken<SessionGateway>(
    'SESSION_GATEWAY'
  );
