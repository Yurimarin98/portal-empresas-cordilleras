import { Provider } from '@angular/core';

import {
  AccountMovementsStore
} from './state/account-movements.store';

import {
  BeneficiaryEnrollmentStore
} from './state/beneficiary-enrollment.store';

import {
  SessionStore
} from './state/session.store';

export const presentationProviders:
  Provider[] = [

  AccountMovementsStore,

  BeneficiaryEnrollmentStore,

  SessionStore
];
