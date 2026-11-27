import { TestBed } from '@angular/core/testing';

import {
  ErrorPanelComponent
}
  from './error-panel.component';

describe(
  'ErrorPanelComponent',
  () => {

    beforeEach(async () => {

      await TestBed.configureTestingModule({
        imports: [
          ErrorPanelComponent
        ]
      }).compileComponents();
    });

    it(
      'should create',
      () => {

        const fixture =
          TestBed.createComponent(
            ErrorPanelComponent
          );

        expect(
          fixture.componentInstance
        ).toBeTruthy();

      }
    );
  }
);
