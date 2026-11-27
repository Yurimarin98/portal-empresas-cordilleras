import { fakeAsync, tick }
  from '@angular/core/testing';

import {
  SessionStore
}
  from './session.store';

describe(
  'SessionStore',
  () => {

    let store:
      SessionStore;

    beforeEach(() => {

      store =
        new SessionStore(
          {
            execute: jest.fn()
          } as any
        );

    });

    it(
      'should expire session',
      fakeAsync(() => {

        tick(301000);

        expect(
          store.expired()
        ).toBeTruthy();

      })
    );

    it(
      'should warn before timeout',
      fakeAsync(() => {

        tick(241000);

        expect(
          store.shouldWarn()
        ).toBeTruthy();

      })
    );

  }
);
