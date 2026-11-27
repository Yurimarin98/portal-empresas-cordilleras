import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { SessionStore }
  from '../../state/session.store';

import {
  SessionBannerComponent
}
  from '../../components/session-banner/session-banner.component';

import {
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import { CommonModule }
  from '@angular/common';

import {
  BeneficiaryEnrollmentStore
}
  from '../../state/beneficiary-enrollment.store';

import {
  BeneficiaryFormMapper
}
  from '../../mappers/beneficiary-form.mapper';

import {
  BANK_OPTIONS
}
  from './bank-options';

@Component({
  standalone: true,

  selector:
    'app-beneficiary-enrollment-page',

  imports: [
    CommonModule,
    ReactiveFormsModule,
    SessionBannerComponent
  ],

  changeDetection:
  ChangeDetectionStrategy.OnPush,

  templateUrl:
    './beneficiary-enrollment.page.html'
})
export class BeneficiaryEnrollmentPage {

  private readonly fb =
    inject(FormBuilder);

  private readonly destroyRef =
    inject(DestroyRef);

  readonly store =
    inject(
      BeneficiaryEnrollmentStore
    );

  readonly sessionStore =
    inject(SessionStore);

  readonly banks =
    BANK_OPTIONS;

  readonly form =
    this.fb.nonNullable.group({

      documentType: [
        'CC'
      ],

      documentNumber: [
        '',
        Validators.required
      ],

      holderName: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(80)
        ]
      ],

      bankCode: [
        '',
        Validators.required
      ],

      accountType: [
        'SAVINGS'
      ],

      accountNumber: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^\\d{11}$/
          )
        ]
      ],

      alias: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(30)
        ]
      ],

      dynamicCode: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^\\d{6}$/
          )
        ]
      ]
    });

  constructor() {

    this.form.valueChanges
      .pipe(
        takeUntilDestroyed(
          this.destroyRef
        )
      )
      .subscribe(value => {

        this.store.updateDraft(
          value
        );

      });

    this.restoreDraft();

  }

  submit(): void {

    if (
      this.form.invalid
    ) {
      this.form.markAllAsTouched();
      return;
    }

    const command =
      BeneficiaryFormMapper
        .toCommand(
          this.form.getRawValue()
        );

    this.store.submit(
      command
    );

  }

  private restoreDraft(): void {

    const draft =
      this.store.draft();

    this.form.patchValue(
      draft,
      {
        emitEvent: false
      }
    );

  }
}
