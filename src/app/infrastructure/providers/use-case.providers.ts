import { Provider } from '@angular/core';

import {
  ACCOUNT_MOVEMENT_REPOSITORY,
  BENEFICIARY_REPOSITORY,
  SESSION_GATEWAY
}
  from '../tokens/domain-ports.tokens';

import {
  GET_ACCOUNT_MOVEMENTS_USE_CASE,
  ENROLL_BENEFICIARY_USE_CASE,
  EXTEND_SESSION_USE_CASE
}
  from '../tokens/use-case.tokens';

import {
  AccountMovementRepository
} from '../../domain/ports/account-movement.repository';

import {
  BeneficiaryRepository
} from '../../domain/ports/beneficiary.repository';

import {
  SessionGateway
} from '../../domain/ports/session.gateway';

import {
  GetAccountMovementsUseCaseImpl
}
  from '../../application/queries/get-account-movements/get-account-movements.use-case.impl';

import {
  EnrollBeneficiaryUseCaseImpl
}
  from '../../application/commands/enroll-beneficiary/enroll-beneficiary.use-case.impl';

import {
  ExtendSessionUseCaseImpl
}
  from '../../application/commands/extend-session/extend-session.use-case.impl';

export const useCaseProviders:
  Provider[] = [

  {
    provide:
    GET_ACCOUNT_MOVEMENTS_USE_CASE,

    useFactory: (
      repository:
      AccountMovementRepository
    ) =>
      new GetAccountMovementsUseCaseImpl(
        repository
      ),

    deps: [
      ACCOUNT_MOVEMENT_REPOSITORY
    ]
  },

  {
    provide:
    ENROLL_BENEFICIARY_USE_CASE,

    useFactory: (
      repository:
      BeneficiaryRepository
    ) =>
      new EnrollBeneficiaryUseCaseImpl(
        repository
      ),

    deps: [
      BENEFICIARY_REPOSITORY
    ]
  },

  {
    provide:
    EXTEND_SESSION_USE_CASE,

    useFactory: (
      gateway:
      SessionGateway
    ) =>
      new ExtendSessionUseCaseImpl(
        gateway
      ),

    deps: [
      SESSION_GATEWAY
    ]
  }
];
