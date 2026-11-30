import { SessionGateway } from '../../../domain/ports/session.gateway';

import { ExtendSessionCommand } from './extend-session.command';

import { ExtendSessionUseCase } from './extend-session.use-case.port';
import {err, ok, Result} from '../../types/result.type';
import {AppError} from '../../errors/app-error';
import {ExtendSessionData} from './extend-session.data';
import {AppErrorMapper} from '../../mappers/app-error.mapper';

export class ExtendSessionUseCaseImpl
  implements ExtendSessionUseCase {

  constructor(
    private readonly sessionGateway: SessionGateway
  ) {}

  async execute(
    _: ExtendSessionCommand
  ): Promise<Result<ExtendSessionData, AppError>> {

    try {
      const inactivityRemainingSeconds =
        await this.sessionGateway.extendSession();

      return ok({inactivityRemainingSeconds})
    } catch (error: unknown) {
      return err(AppErrorMapper.toAppError(error))
    }
  }
}
