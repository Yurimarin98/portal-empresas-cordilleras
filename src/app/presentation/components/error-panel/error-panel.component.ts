import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { StoreError }
  from '../../state/models/store-error.model';

@Component({
  selector: 'app-error-panel',

  standalone: true,

  imports: [
    CommonModule
  ],

  changeDetection:
  ChangeDetectionStrategy.OnPush,

  templateUrl:
    './error-panel.component.html'
})
export class ErrorPanelComponent {

  readonly error =
    input.required<StoreError>();

  readonly retry =
    output<void>();

  onRetry(): void {

    this.retry.emit();

  }
}
