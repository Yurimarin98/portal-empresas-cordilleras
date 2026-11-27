import { EnrollBeneficiaryUseCaseImpl } from './enroll-beneficiary.use-case.impl';

describe('EnrollBeneficiaryUseCaseImpl', () => {

  it('should enroll beneficiary', async () => {

    const repository = {
      enroll: jest.fn().mockResolvedValue(undefined)
    };

    const useCase =
      new EnrollBeneficiaryUseCaseImpl(
        repository as any
      );

    const result =
      await useCase.execute({
        input: {
          documentType: 'CC',
          documentNumber: '12345678',
          holderName: 'John Doe',
          bankCode: '001',
          accountType: 'SAVINGS',
          accountNumber: '00012345678',
          alias: 'Payroll',
          dynamicCode: '123456'
        }
      });

    expect(
      repository.enroll
    ).toHaveBeenCalled();

    expect(
      result.success
    ).toBeTruthy();
  });

});
