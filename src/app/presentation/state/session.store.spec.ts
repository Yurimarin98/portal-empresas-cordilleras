import {ComponentFixture, fakeAsync, TestBed, tick}
  from '@angular/core/testing';

import {
  SessionStore
}
  from './session.store';
import {EXTEND_SESSION_USE_CASE} from '../../infrastructure/tokens/use-case.tokens';

describe(
  'SessionStore',
  () => {

    let store: SessionStore;

    const useCaseMock = {
      execute:
        jest.fn()
    }

    beforeEach(
      async () => {
        jest.useFakeTimers();
        await TestBed.configureTestingModule({
          providers: [
            SessionStore,
            {
              provide: EXTEND_SESSION_USE_CASE, useValue: useCaseMock
            }
          ]
        }).compileComponents();

        store =
          TestBed.inject(
            SessionStore
          );
      }
    );

    it('should expire session',  () => {
        jest.advanceTimersByTime(301_000);
        expect(
          store.expired()
        ).toBeTruthy();

      }
    );

    it(
      'should warn before timeout', ()=> {
      jest.advanceTimersByTime(241_000);

        expect(
          store.shouldWarn()
        ).toBeTruthy();

      }
    );

  }
);
