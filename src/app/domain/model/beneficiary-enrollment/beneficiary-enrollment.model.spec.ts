import { BeneficiaryEnrollment } from './beneficiary-enrollment.model';
import { InvalidEnrollmentDataError } from '../../errors/invalid-enrollment-data.error';

describe('BeneficiaryEnrollment', () => {
  it('should create beneficiary', () => {
    const beneficiary =
      BeneficiaryEnrollment.create({
        id: 'BEN-1',
        documentType: 'CC',
        documentNumber: '12345678',
        holderName: 'John Doe',
        bankCode: '001',
        accountType: 'SAVINGS',
        accountNumber: '00012345678',
        alias: 'Personal',
        dynamicCode: '123456'
      });

    expect(
      beneficiary.documentType
    ).toBe('CC');

    expect(
      Object.isFrozen(beneficiary)
    ).toBeTruthy();
  });

  it('should reject invalid account number', () => {
    expect(() =>
      BeneficiaryEnrollment.create({
        id: '1',
        documentType: 'CC',
        documentNumber: '12345678',
        holderName: 'John Doe',
        bankCode: '001',
        accountType: 'SAVINGS',
        accountNumber: '123',
        alias: 'Alias',
        dynamicCode: '123456'
      })
    ).toThrow(
      InvalidEnrollmentDataError
    );
  });

  it('should reject invalid dynamic code', () => {
    expect(() =>
      BeneficiaryEnrollment.create({
        id: '1',
        documentType: 'CC',
        documentNumber: '12345678',
        holderName: 'John Doe',
        bankCode: '001',
        accountType: 'SAVINGS',
        accountNumber: '00012345678',
        alias: 'Alias',
        dynamicCode: '1'
      })
    ).toThrow(
      InvalidEnrollmentDataError
    );
  });
});
