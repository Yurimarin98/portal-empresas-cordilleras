import { DomainError } from './domain.error';

export class MovementQueryError extends DomainError {
  constructor(message: string) {
    super('MOVEMENT_QUERY_ERROR', message);
  }
}
