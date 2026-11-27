import { TestBed } from '@angular/core/testing';

import { signal } from '@angular/core';

import {
  AccountMovementsPage
}
  from './account-movements.page';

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

      emptyMonth:
        signal(false),

      emptySearch:
        signal(false)
    };

    beforeEach(
      async () => {

        await TestBed.configureTestingModule({
          imports: [
            AccountMovementsPage
          ],

          providers: [
            {
              provide: 'AccountMovementsStore',
              useValue:
              storeMock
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
