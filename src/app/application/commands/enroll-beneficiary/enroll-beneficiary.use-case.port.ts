import { EnrollBeneficiaryCommand } from './enroll-beneficiary.command';
import { EnrollBeneficiaryData } from './enroll-beneficiary.data';
import {Result} from '../../types/result.type';
import {AppError} from '../../errors/app-error';

export interface EnrollBeneficiaryUseCase {
  execute(
    command: EnrollBeneficiaryCommand
  ): Promise<Result<EnrollBeneficiaryData, AppError>>;
}
