import {
  Injectable,
  computed,
  signal
}
  from '@angular/core';

import { EnrollBeneficiaryUseCase }
  from '../../application/commands/enroll-beneficiary/enroll-beneficiary.use-case.port';

import { EnrollBeneficiaryCommand }
  from '../../application/commands/enroll-beneficiary/enroll-beneficiary.command';

import { PresentationErrorMapper }
  from '../mappers/presentation-error.mapper';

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

@Injectable()
export class BeneficiaryEnrollmentStore {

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

  constructor(
    private readonly useCase:
    EnrollBeneficiaryUseCase
  ) {}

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

  submit(): void {

    this.loadingSignal.set(
      true
    );

    const command =
      new EnrollBeneficiaryCommand({
        ...this.draft()
      });

    this.useCase
      .execute(command)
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
