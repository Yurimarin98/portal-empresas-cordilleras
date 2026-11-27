import { SessionGateway } from '../../../domain/ports/session.gateway';

import { ExtendSessionCommand } from './extend-session.command';

import { ExtendSessionResult } from './extend-session.result';

import { ExtendSessionUseCase } from './extend-session.use-case.port';

export class ExtendSessionUseCaseImpl
  implements ExtendSessionUseCase {

  constructor(
    private readonly sessionGateway: SessionGateway
  ) {}

  async execute(
    _: ExtendSessionCommand
  ): Promise<ExtendSessionResult> {

    const inactivityRemainingSeconds =
      await this.sessionGateway.extendSession();

    return {
      inactivityRemainingSeconds
    };
  }
}
