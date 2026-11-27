import { DocumentNumberValueObject } from './document-number.value-object';
import { InvalidEnrollmentDataError } from '../../../errors/invalid-enrollment-data.error';

describe('DocumentNumberValueObject', () => {
  describe('CC', () => {
    it('should accept valid CC', () => {
      const value =
        DocumentNumberValueObject.create(
          '12345678',
          'CC'
        );

      expect(value.getValue()).toBe('12345678');
    });

    it('should reject invalid CC', () => {
      expect(() =>
        DocumentNumberValueObject.create(
          '123',
          'CC'
        )
      ).toThrow(InvalidEnrollmentDataError);
    });
  });

  describe('CE', () => {
    it('should accept valid CE', () => {
      const value =
        DocumentNumberValueObject.create(
          'AB123456',
          'CE'
        );

      expect(value.getValue()).toBe('AB123456');
    });

    it('should reject invalid CE', () => {
      expect(() =>
        DocumentNumberValueObject.create(
          '$$$$',
          'CE'
        )
      ).toThrow(InvalidEnrollmentDataError);
    });
  });

  describe('NIT', () => {
    it('should accept valid NIT format', () => {
      const value =
        DocumentNumberValueObject.create(
          '9001234567',
          'NIT'
        );

      expect(value.getValue())
        .toBe('9001234567');
    });

    it('should reject invalid NIT format', () => {
      expect(() =>
        DocumentNumberValueObject.create(
          '123',
          'NIT'
        )
      ).toThrow(InvalidEnrollmentDataError);
    });
  });
});
