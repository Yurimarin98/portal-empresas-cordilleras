import { Provider } from '@angular/core';

import {
  infrastructureProviders
} from './infrastructure.providers';

import {
  useCaseProviders
} from './use-case.providers';

export const applicationProviders:
  ReadonlyArray<Provider> = [

  ...infrastructureProviders,

  ...useCaseProviders
];
