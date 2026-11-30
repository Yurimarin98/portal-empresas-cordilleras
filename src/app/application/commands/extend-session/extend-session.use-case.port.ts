import { ExtendSessionCommand } from './extend-session.command';
import {Result} from '../../types/result.type';
import {AppError} from '../../errors/app-error';
import {ExtendSessionData} from './extend-session.data';

export interface ExtendSessionUseCase {
  execute(
    command: ExtendSessionCommand
  ): Promise<Result<ExtendSessionData, AppError>>;
}
