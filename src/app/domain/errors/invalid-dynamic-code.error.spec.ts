import { InvalidDynamicCodeError } from './invalid-dynamic-code.error';

describe('InvalidDynamicCodeError', () => {
  it('should expose remaining attempts', () => {
    const error =
      new InvalidDynamicCodeError(2);

    expect(error.remainingAttempts)
      .toBe(2);

    expect(error.code)
      .toBe('INVALID_DYNAMIC_CODE');
  });
});
