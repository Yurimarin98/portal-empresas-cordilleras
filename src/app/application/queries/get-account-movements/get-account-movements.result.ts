import { AccountMovement } from '../../../domain/model/account-movement/account-movement.model';

export interface GetAccountMovementsResult {
  readonly movements: readonly AccountMovement[];
  readonly nextCursor?: string;
  readonly total: number;
}
