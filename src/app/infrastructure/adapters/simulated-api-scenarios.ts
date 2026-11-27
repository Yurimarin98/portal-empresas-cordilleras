export interface SimulatedApiScenarios {

  accountingClose: boolean;

  duplicateBeneficiary: boolean;

  invalidDynamicCode: boolean;

  sessionExpired: boolean;

  absoluteSessionLimit: boolean;

  rateLimitExceeded: boolean;
}

export const DEFAULT_SCENARIOS:
  SimulatedApiScenarios = {

  accountingClose: false,

  duplicateBeneficiary: false,

  invalidDynamicCode: false,

  sessionExpired: false,

  absoluteSessionLimit: false,

  rateLimitExceeded: false
};
