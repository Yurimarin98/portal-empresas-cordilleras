import {
  ComponentFixture,
  TestBed
}
  from '@angular/core/testing';

import {
  signal
}
  from '@angular/core';

import {
  BeneficiaryEnrollmentPage
}
  from './beneficiary-enrollment.page';
import {BeneficiaryEnrollmentStore} from '../../state/beneficiary-enrollment.store';
import {SessionStore} from '../../state/session.store';

describe(
  'BeneficiaryEnrollmentPage',
  () => {

    let fixture:
      ComponentFixture<
        BeneficiaryEnrollmentPage
      >;

    const storeMock = {
      draft:
        signal({
          documentType: 'CC',
          documentNumber: '',
          holderName: '',
          bankCode: '',
          accountType: 'SAVINGS',
          accountNumber: '',
          alias: '',
          dynamicCode: ''
        }),

      error:
        signal(null),

      loading:
        signal(false),

      success:
        signal(false),

      remainingAttempts:
        signal(null),

      updateDraft:
        jest.fn(),

      submit:
        jest.fn()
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

      error:
      signal(null),

      extend:
        jest.fn(),

      logout:
        jest.fn()
    };

    beforeEach(
      async () => {

        await TestBed.configureTestingModule({
          imports: [
            BeneficiaryEnrollmentPage
          ],
          providers: [
            {
              provide: BeneficiaryEnrollmentStore, useValue: storeMock
            },
            {
              provide: SessionStore, useValue: sessionStoreMock
            }
          ]
        }).compileComponents();

        fixture =
          TestBed.createComponent(
            BeneficiaryEnrollmentPage
          );

        fixture.detectChanges();
      }
    );

    it(
      'should create component',
      () => {

        expect(
          fixture.componentInstance
        ).toBeTruthy();

      }
    );

    it(
      'should not submit invalid form',
      () => {

        fixture
          .componentInstance
          .submit();

        expect(
          storeMock.submit
        ).not.toHaveBeenCalled();

      }
    );

    it(
      'should submit valid form',
      () => {

        fixture.componentInstance
          .form.patchValue({

          documentType: 'CC',

          documentNumber:
            '12345678',

          holderName:
            'Juan Perez',

          bankCode:
            '0101',

          accountType:
            'SAVINGS',

          accountNumber:
            '00012345678',

          alias:
            'Nomina',

          dynamicCode:
            '123456'
        });

        fixture
          .componentInstance
          .submit();

        expect(
          storeMock.submit
        ).toHaveBeenCalled();
      }
    );
  }
);
