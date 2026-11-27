import { Provider } from '@angular/core';

import { SimulatedBankingApiAdapter } from '../adapters/simulated-banking-api.adapter';

import {
  ACCOUNT_MOVEMENT_REPOSITORY,
  BENEFICIARY_REPOSITORY,
  SESSION_GATEWAY
}
  from '../tokens/domain-ports.tokens';

export const infrastructureProviders:
  Provider[] = [

  SimulatedBankingApiAdapter,

  {
    provide:
    ACCOUNT_MOVEMENT_REPOSITORY,

    useExisting:
    SimulatedBankingApiAdapter
  },

  {
    provide:
    BENEFICIARY_REPOSITORY,

    useExisting:
    SimulatedBankingApiAdapter
  },

  {
    provide:
    SESSION_GATEWAY,

    useExisting:
    SimulatedBankingApiAdapter
  }
];
