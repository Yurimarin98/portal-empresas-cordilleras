 import { TestBed } from '@angular/core/testing';

import { signal } from '@angular/core';

import {
  AccountMovementsPage
}
  from './account-movements.page';
 import {AccountMovementsStore} from '../../state/account-movements.store';
 import {SessionStore} from '../../state/session.store';

describe(
  'AccountMovementsPage',
  () => {

    const storeMock = {

      search: jest.fn(),

      movements:
        signal([]),

      loading:
        signal(false),

      total:
        signal(0),

      cursor:
        signal(undefined),

      error:
        signal(null),

      hasResults:
        signal(false),

      emptySearch:
        signal(false)
    };



    const sessionStoreMock = {
      expired: signal(false),

      inactivityRemaining:
        signal(null),

      absoluteRemaining:
        signal(false),

      extending:
        signal(false),

      shouldWarn:
        signal(false),

      extend:
        jest.fn(),

      logout:
        jest.fn()
    };

    beforeEach(
      async () => {

        await TestBed.configureTestingModule({
          imports: [
            AccountMovementsPage
          ],

          providers: [
            {
              provide: AccountMovementsStore, useValue: storeMock
            },
            {
              provide: SessionStore, useValue: sessionStoreMock
            }
          ]
        }).compileComponents();
      }
    );

    it(
      'should create',
      () => {

        const fixture =
          TestBed.createComponent(
            AccountMovementsPage
          );

        expect(
          fixture.componentInstance
        ).toBeTruthy();
      }
    );

    it(
      'should request initial data',
      () => {

        TestBed.createComponent(
          AccountMovementsPage
        );

        expect(
          storeMock.search
        ).toHaveBeenCalled();
      }
    );
  }
);
