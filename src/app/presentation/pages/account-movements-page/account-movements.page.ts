import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject
} from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';

import {
  debounceTime,
  distinctUntilChanged
} from 'rxjs';

import { SessionStore }
  from '../../state/session.store';

import {
  SessionBannerComponent
}
  from '../../components/session-banner/session-banner.component';

import {
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import { CommonModule } from '@angular/common';

import { AccountMovementsStore }
  from '../../state/account-movements.store';

import {
  GET_ACCOUNT_MOVEMENTS_USE_CASE
}
  from '../../../infrastructure/tokens/use-case.tokens';

import {
  AccountMovementsTableComponent
}
  from '../../components/account-movements-table/account-movements-table.component';

import {
  GetAccountMovementsQuery
}
  from '../../../application/queries/get-account-movements/get-account-movements.query';

@Component({
  standalone: true,

  selector:
    'app-account-movements-page',

  imports: [
    CommonModule,
    ReactiveFormsModule,
    SessionBannerComponent,
    AccountMovementsTableComponent
  ],

  changeDetection:
  ChangeDetectionStrategy.OnPush,

  templateUrl:
    './account-movements.page.html'
})
export class AccountMovementsPage {

  private readonly destroyRef =
    inject(DestroyRef);

  readonly store: AccountMovementsStore =
    inject(AccountMovementsStore);

  readonly sessionStore: SessionStore =
    inject(SessionStore);

  readonly searchForm =
    new FormGroup({
      searchText:
        new FormControl<string>(''),
    });

  readonly accountNumber =
    '00012345678';

  readonly monthLabel =
    'Noviembre 2026';

  constructor() {

    this.bindSearch();

    this.loadInitialData();
  }

  retry(): void {

    this.loadInitialData();

  }

  loadMore(): void {

    const cursor =
      this.store.cursor();

    if (!cursor) {
      return;
    }

    this.store.search(
      new GetAccountMovementsQuery({
        accountNumber:
        this.accountNumber,

        fromDate:
          new Date(2026, 10, 1),

        toDate:
          new Date(2026, 10, 30),

        cursor,

        limit: 200
      })
    );

  }

  private bindSearch(): void {

    this.searchForm.controls.searchText
      .valueChanges

      .pipe(
        debounceTime(250),

        distinctUntilChanged(),

        takeUntilDestroyed(
          this.destroyRef
        )
      )

      .subscribe(searchText => {
        this.store.search(
          new GetAccountMovementsQuery({
            accountNumber:
            this.accountNumber,

            fromDate:
              new Date(2026, 10, 1),

            toDate:
              new Date(2026, 10, 30),

            searchText:
              searchText ?? '',

            limit: 200
          })
        );

      });
  }

  private loadInitialData(): void {

    this.store.search(
      new GetAccountMovementsQuery({
        accountNumber:
        this.accountNumber,

        fromDate:
          new Date(2026, 10, 1),

        toDate:
          new Date(2026, 10, 30),

        limit: 200
      })
    );

  }
}
