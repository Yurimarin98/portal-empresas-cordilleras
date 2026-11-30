import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output, signal
} from '@angular/core';

import {CommonModule}
  from '@angular/common';

@Component({
  selector: 'app-session-banner',

  standalone: true,

  imports: [
    CommonModule
  ],

  changeDetection:
  ChangeDetectionStrategy.OnPush,

  templateUrl:
    './session-banner.component.html'
})
export class SessionBannerComponent {

  readonly inactivitySeconds =
    input.required<number>();

  readonly absoluteSeconds =
    input.required<number>();

  readonly expired =
    input.required<boolean>();

  readonly extending =
    input.required<boolean>();

  readonly error =
    input<any>(null);

  readonly extendSession =
    output<void>();

  readonly showWarning =
    computed(
      () =>
        !this.error()
        &&
        this.inactivitySeconds() <= 60
        &&
        !this.expired()
    );

  requestExtension(): void {

    this.extendSession.emit();

  }
}
