import {
  Injectable,
  computed,
  signal
}
  from '@angular/core';

import { timer } from 'rxjs';

import {
  ExtendSessionUseCase
}
  from '../../application/commands/extend-session/extend-session.use-case.port';

import {
  ExtendSessionCommand
}
  from '../../application/commands/extend-session/extend-session.command';

@Injectable()
export class SessionStore {

  private readonly inactivitySeconds =
    signal(300);

  private readonly absoluteSeconds =
    signal(1800);

  private readonly expiredSignal =
    signal(false);

  private readonly extendingSignal =
    signal(false);

  readonly expired =
    this.expiredSignal.asReadonly();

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
    private readonly useCase:
    ExtendSessionUseCase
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

    this.useCase
      .execute(
        new ExtendSessionCommand()
      )
      .subscribe(result => {

        this.extendingSignal.set(
          false
        );

        if (
          !result.success
        ) {
          return;
        }

        this.inactivitySeconds
          .set(
            result.data
              .inactivityRemainingSeconds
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

    if (
      this.expired()
    ) {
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
