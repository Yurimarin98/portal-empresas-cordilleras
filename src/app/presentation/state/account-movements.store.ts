import {
  Injectable,
  Signal,
  computed,
  signal
} from '@angular/core';

import {
  Subject,
  EMPTY,
  from
} from 'rxjs';

import {
  switchMap,
  tap,
  catchError
} from 'rxjs/operators';

import { GetAccountMovementsUseCase } from '../../application/queries/get-account-movements/get-account-movements.use-case.port';

import { GetAccountMovementsQuery } from '../../application/queries/get-account-movements/get-account-movements.query';

import { AccountMovement } from '../../domain/model/account-movement/account-movement.model';

import { PresentationErrorMapper } from '../mappers/presentation-error.mapper';

@Injectable()
export class AccountMovementsStore {

  private readonly searchRequests$ =
    new Subject<GetAccountMovementsQuery>();

  private readonly movementsSignal =
    signal<readonly AccountMovement[]>([]);

  private readonly loadingSignal =
    signal(false);

  private readonly paginationLoadingSignal =
    signal(false);

  private readonly totalSignal =
    signal(0);

  private readonly cursorSignal =
    signal<string | undefined>(
      undefined
    );

  private readonly errorSignal =
    signal<any>(null);

  private readonly searchedSignal =
    signal(false);

  readonly movements =
    this.movementsSignal.asReadonly();

  readonly loading =
    this.loadingSignal.asReadonly();

  readonly paginationLoading =
    this.paginationLoadingSignal.asReadonly();

  readonly total =
    this.totalSignal.asReadonly();

  readonly cursor =
    this.cursorSignal.asReadonly();

  readonly error =
    this.errorSignal.asReadonly();

  readonly hasResults =
    computed(
      () =>
        this.movements().length > 0
    );

  readonly emptyMonth =
    computed(
      () =>
        this.searchedSignal()
        &&
        this.movements().length === 0
    );

  readonly emptySearch =
    computed(
      () =>
        this.searchedSignal()
        &&
        this.movements().length === 0
    );

  constructor(
    private readonly useCase:
    GetAccountMovementsUseCase
  ) {

    this.connectSearchFlow();

  }

  search(
    query:
    GetAccountMovementsQuery
  ): void {

    this.searchRequests$.next(
      query
    );

  }

  private connectSearchFlow(): void {

    this.searchRequests$

      .pipe(

        tap(() => {

          this.loadingSignal.set(
            true
          );

          this.errorSignal.set(
            null
          );

        }),

        switchMap(query =>
          this.useCase
            .execute(query)
            .pipe(

              tap(result => {

                if (!result.success) {

                  this.errorSignal.set(
                    PresentationErrorMapper
                      .toStoreError(
                        result.error
                      )
                  );

                  return;
                }

                this.movementsSignal.set(
                  result.data.movements
                );

                this.totalSignal.set(
                  result.data.total
                );

                this.cursorSignal.set(
                  result.data.nextCursor
                );

                this.searchedSignal.set(
                  true
                );

              }),

              catchError(() => {

                return EMPTY;

              })
            )
        )

      )

      .subscribe({

        complete: () => {

          this.loadingSignal.set(
            false
          );

        }

      });
  }
}
