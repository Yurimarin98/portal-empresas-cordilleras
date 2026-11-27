import { ExtendSessionUseCaseImpl } from './extend-session.use-case.impl';

describe('ExtendSessionUseCaseImpl', () => {

  it('should extend session', async () => {

    const gateway = {
      extendSession:
        jest.fn().mockResolvedValue(300)
    };

    const useCase =
      new ExtendSessionUseCaseImpl(
        gateway as any
      );

    const result =
      await useCase.execute({} as any);

    expect(
      gateway.extendSession
    ).toHaveBeenCalled();

    expect(
      result.inactivityRemainingSeconds
    ).toBe(300);
  });

});
