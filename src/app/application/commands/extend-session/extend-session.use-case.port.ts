import { ExtendSessionCommand } from './extend-session.command';
import { ExtendSessionResult } from './extend-session.result';

export interface ExtendSessionUseCase {
  execute(
    command: ExtendSessionCommand
  ): Promise<ExtendSessionResult>;
}
