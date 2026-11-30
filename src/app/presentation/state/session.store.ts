import {
  Injectable,
  computed,
  signal, inject
}
  from '@angular/core';

import {defer, timer, from} from 'rxjs';

import {
  ExtendSessionUseCase
}
  from '../../application/commands/extend-session/extend-session.use-case.port';

import {
  ExtendSessionCommand
}
  from '../../application/commands/extend-session/extend-session.command';
import {EXTEND_SESSION_USE_CASE} from '../../infrastructure/tokens/use-case.tokens';
import {PresentationErrorMapper} from '../mappers/presentation-error.mapper';


@Injectable({
  providedIn: 'root',
})
export class SessionStore {

  private readonly useCase =
    inject<ExtendSessionUseCase>(
      EXTEND_SESSION_USE_CASE,
    );

  private readonly inactivitySeconds =
    signal(300);

  private readonly absoluteSeconds =
    signal(1800);

  private readonly expiredSignal =
    signal(false);

  private readonly extendingSignal =
    signal(false);

  private readonly errorSignal =
    signal<any>(null);

  readonly expired =
    this.expiredSignal.asReadonly();

  readonly error =
    this.errorSignal.asReadonly();

  readonly inactivityRemaining =
    this.inactivitySeconds.asReadonly();

  readonly absoluteRemaining =
    this.absoluteSeconds.asReadonly();

  readonly extending =
    this.extendingSignal.asReadonly();

  readonly shouldWarn =
    computed(
      () =>
        this.inactivitySeconds() <= 60
    );

  constructor(
  ) {

    this.startTimers();

  }

  extend(): void {

    if (
      this.extending()
    ) {
      return;
    }

    this.extendingSignal.set(
      true
    );

    defer(() => from( this.useCase
      .execute(
        new ExtendSessionCommand()
      )))
      .subscribe(result => {

        this.extendingSignal.set(
          false
        );

        if (
          !result.success
        ) {
          this.errorSignal.set(
            PresentationErrorMapper
              .toStoreError(
                result.error
              )
          );

          return;
        }

        this.inactivitySeconds
          .set(
            result.data.inactivityRemainingSeconds
          );

      });
  }

  private startTimers(): void {

    timer(0, 1000)
      .subscribe(() => {

        this.tick();

      });
  }

  private tick(): void {

    if ( this.expired()) {
      return;
    }

    this.inactivitySeconds.update(
      value =>
        Math.max(0, value - 1)
    );

    this.absoluteSeconds.update(
      value =>
        Math.max(0, value - 1)
    );

    if (
      this.inactivitySeconds() === 0
      ||
      this.absoluteSeconds() === 0
    ) {
      this.expiredSignal.set(
        true
      );
    }
  }

  logout(): void {

    this.expiredSignal.set(
      true
    );

    this.inactivitySeconds.set(
      0
    );

    this.absoluteSeconds.set(
      0
    );
  }
}
