import { randomUUID } from 'crypto';

import { BeneficiaryRepository } from '../../../domain/ports/beneficiary.repository';

import { BeneficiaryEnrollmentMapper } from '../../mappers/beneficiary-enrollment.mapper';

import { EnrollBeneficiaryCommand } from './enroll-beneficiary.command';
import { EnrollBeneficiaryResult } from './enroll-beneficiary.result';
import { EnrollBeneficiaryUseCase } from './enroll-beneficiary.use-case.port';

export class EnrollBeneficiaryUseCaseImpl
  implements EnrollBeneficiaryUseCase {

  constructor(
    private readonly repository: BeneficiaryRepository
  ) {}

  async execute(
    command: EnrollBeneficiaryCommand
  ): Promise<EnrollBeneficiaryResult> {

    const beneficiaryId = randomUUID();

    const beneficiary =
      BeneficiaryEnrollmentMapper.toDomain(
        beneficiaryId,
        command.input
      );

    await this.repository.enroll(
      beneficiary
    );

    return {
      success: true,
      beneficiaryId
    };
  }
}
