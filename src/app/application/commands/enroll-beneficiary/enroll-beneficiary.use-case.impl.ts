import {BeneficiaryRepository} from '../../../domain/ports/beneficiary.repository';

import {BeneficiaryEnrollmentMapper} from '../../mappers/beneficiary-enrollment.mapper';

import {EnrollBeneficiaryCommand} from './enroll-beneficiary.command';
import {EnrollBeneficiaryData} from './enroll-beneficiary.data';
import {EnrollBeneficiaryUseCase} from './enroll-beneficiary.use-case.port';
import {err, ok, Result} from '../../types/result.type';
import {AppError} from '../../errors/app-error';
import {DomainError} from '../../../domain/errors/domain.error';
import {AppErrorMapper} from '../../mappers/app-error.mapper';

export class EnrollBeneficiaryUseCaseImpl
  implements EnrollBeneficiaryUseCase {

  constructor(
    private readonly repository: BeneficiaryRepository
  ) {
  }

  async execute(
    command: EnrollBeneficiaryCommand
  ): Promise<Result<EnrollBeneficiaryData, AppError>> {

    try {
      const beneficiaryId = crypto.randomUUID();

      const beneficiary =
        BeneficiaryEnrollmentMapper.toDomain(
          beneficiaryId,
          command.input
        );

      await this.repository.enroll(
        beneficiary
      );

      return ok({
        beneficiaryId
      });
    } catch (error: unknown) {
      return err(AppErrorMapper.toAppError(error))

    }
  }
}
