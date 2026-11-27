import { Provider } from '@angular/core';

import {
  infrastructureProviders
} from './infrastructure.providers';

import {
  useCaseProviders
} from './use-case.providers';

import {
  presentationProviders
} from '../../presentation/presentation.providers';

export const applicationProviders:
  ReadonlyArray<Provider> = [

  ...infrastructureProviders,

  ...useCaseProviders,

  ...presentationProviders
];
