import { InjectionToken } from '@angular/core';

import { GetAccountMovementsUseCase } from '../../application/queries/get-account-movements/get-account-movements.use-case.port';

import { EnrollBeneficiaryUseCase } from '../../application/commands/enroll-beneficiary/enroll-beneficiary.use-case.port';

import { ExtendSessionUseCase } from '../../application/commands/extend-session/extend-session.use-case.port';

export const GET_ACCOUNT_MOVEMENTS_USE_CASE =
  new InjectionToken<GetAccountMovementsUseCase>(
    'GET_ACCOUNT_MOVEMENTS_USE_CASE'
  );

export const ENROLL_BENEFICIARY_USE_CASE =
  new InjectionToken<EnrollBeneficiaryUseCase>(
    'ENROLL_BENEFICIARY_USE_CASE'
  );

export const EXTEND_SESSION_USE_CASE =
  new InjectionToken<ExtendSessionUseCase>(
    'EXTEND_SESSION_USE_CASE'
  );
