import { GetAccountMovementsInput } from './get-account-movements.input';

export class GetAccountMovementsQuery {
  constructor(
    public readonly input: GetAccountMovementsInput
  ) {
    Object.freeze(this);
  }
}
