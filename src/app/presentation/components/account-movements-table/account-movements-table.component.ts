import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { ScrollingModule } from '@angular/cdk/scrolling';

import { AccountMovement } from '../../../domain/model/account-movement/account-movement.model';

@Component({
  selector: 'app-account-movements-table',
  standalone: true,
  imports: [
    CommonModule,
    ScrollingModule
  ],
  changeDetection:
  ChangeDetectionStrategy.OnPush,

  templateUrl:
    './account-movements-table.component.html'
})
export class AccountMovementsTableComponent {

  readonly movements =
    input.required<
      readonly AccountMovement[]
    >();

  trackByMovementId(
    index: number,
    movement: AccountMovement
  ): string {

    return movement.id;

  }

  signedAmount(
    movement: AccountMovement
  ): number {

    return movement.entryType === 'CREDIT'
      ? movement.amount.getValue()
      : movement.amount.getValue() * -1;

  }
}
