import { GetAccountMovementsUseCaseImpl } from './get-account-movements.use-case.impl';

describe('GetAccountMovementsUseCaseImpl', () => {

  it('should return movement list', async () => {

    const repository = {
      findByAccount: jest.fn().mockResolvedValue({
        items: [],
        nextCursor: 'NEXT'
      })
    };

    const useCase =
      new GetAccountMovementsUseCaseImpl(
        repository as any
      );

    const result =
      await useCase.execute({
        input: {
          accountNumber: '123',
          fromDate: new Date(),
          toDate: new Date()
        }
      } as any);

    expect(
      repository.findByAccount
    ).toHaveBeenCalled();

    expect(
      result.nextCursor
    ).toBe('NEXT');
  });

});
