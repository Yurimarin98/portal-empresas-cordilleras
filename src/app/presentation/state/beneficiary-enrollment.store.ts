import {
  Injectable,
  computed,
  signal, inject
}
  from '@angular/core';

import {EnrollBeneficiaryUseCase}
  from '../../application/commands/enroll-beneficiary/enroll-beneficiary.use-case.port';

import {EnrollBeneficiaryCommand}
  from '../../application/commands/enroll-beneficiary/enroll-beneficiary.command';

import {PresentationErrorMapper}
  from '../mappers/presentation-error.mapper';
import {defer, from} from 'rxjs';
import {ExtendSessionUseCase} from '../../application/commands/extend-session/extend-session.use-case.port';
import {ENROLL_BENEFICIARY_USE_CASE, EXTEND_SESSION_USE_CASE} from '../../infrastructure/tokens/use-case.tokens';

export interface BeneficiaryDraft {

  documentType:
    'CC' | 'CE' | 'NIT';

  documentNumber: string;

  holderName: string;

  bankCode: string;

  accountType:
    'SAVINGS'
    | 'CHECKING';

  accountNumber: string;

  alias: string;

  dynamicCode: string;
}


@Injectable({
  providedIn: 'root',
})
export class BeneficiaryEnrollmentStore {

  private readonly useCase =
    inject<EnrollBeneficiaryUseCase>(
      ENROLL_BENEFICIARY_USE_CASE,
    );

  private readonly draftSignal =
    signal<BeneficiaryDraft>({
      documentType: 'CC',
      documentNumber: '',
      holderName: '',
      bankCode: '',
      accountType: 'SAVINGS',
      accountNumber: '',
      alias: '',
      dynamicCode: ''
    });

  private readonly loadingSignal =
    signal(false);

  private readonly successSignal =
    signal(false);

  private readonly errorSignal =
    signal<any>(null);

  private readonly attemptsSignal =
    signal<number | null>(
      null
    );

  readonly draft =
    this.draftSignal.asReadonly();

  readonly loading =
    this.loadingSignal.asReadonly();

  readonly success =
    this.successSignal.asReadonly();

  readonly error =
    this.errorSignal.asReadonly();

  readonly remainingAttempts =
    this.attemptsSignal.asReadonly();

  readonly canSubmit =
    computed(
      () =>
        !this.loading()
    );

  updateDraft(
    partial:
    Partial<BeneficiaryDraft>
  ): void {

    this.draftSignal.update(
      current => ({
        ...current,
        ...partial
      })
    );

  }

  submit(command: EnrollBeneficiaryCommand): void {
    this.loadingSignal.set(
      true
    );

    defer(() => from(this.useCase
      .execute(command)
    ))

      .subscribe(result => {

        this.loadingSignal.set(
          false
        );

        if (!result.success) {

          const error =
            PresentationErrorMapper
              .toStoreError(
                result.error
              );

          this.errorSignal.set(
            error
          );

          this.attemptsSignal.set(
            error.remainingAttempts ??
            null
          );

          return;
        }

        this.successSignal.set(
          true
        );

      });
  }

  clearDraft(): void {

    this.draftSignal.set({
      documentType: 'CC',
      documentNumber: '',
      holderName: '',
      bankCode: '',
      accountType: 'SAVINGS',
      accountNumber: '',
      alias: '',
      dynamicCode: ''
    });

  }
}
