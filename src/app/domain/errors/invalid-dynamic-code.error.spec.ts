import { InvalidDynamicCodeError } from './invalid-dynamic-code.error';

describe('InvalidDynamicCodeError', () => {
  it('should expose remaining attempts', () => {
    const error =
      new InvalidDynamicCodeError(2);

    expect(error.details.remainingAttempts)
      .toBe(2);

    expect(error.code)
      .toBe('CLAVE_DINAMICA_INVALIDA');
  });
});
