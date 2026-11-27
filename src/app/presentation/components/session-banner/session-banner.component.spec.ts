import { TestBed }
  from '@angular/core/testing';

import {
  SessionBannerComponent
}
  from './session-banner.component';

describe(
  'SessionBannerComponent',
  () => {

    beforeEach(async () => {

      await TestBed.configureTestingModule({
        imports: [
          SessionBannerComponent
        ]
      }).compileComponents();

    });

    it(
      'should create',
      () => {

        const fixture =
          TestBed.createComponent(
            SessionBannerComponent
          );

        expect(
          fixture.componentInstance
        ).toBeTruthy();

      }
    );
  }
);
