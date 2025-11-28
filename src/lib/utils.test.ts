import {
  cn,
  formatCurrency,
  formatDate,
  formatRelativeTime,
  isValidEmail,
  generateId,
  capitalizeFirst,
} from './utils';

describe('Utility Functions', () => {
  describe('cn (className utility)', () => {
    it('merges class names correctly', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2');
      expect(cn('class1', undefined, 'class3')).toBe('class1 class3');
    });

    it('handles Tailwind class conflicts', () => {
      expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
    });
  });

  describe('formatCurrency', () => {
    it('formats Kenyan Shillings correctly', () => {
      expect(formatCurrency(1000)).toBe('KES 1,000.00');
      expect(formatCurrency(0)).toBe('KES 0.00');
    });
  });

  describe('formatDate', () => {
    it('formats dates for Kenyan locale', () => {
      const date = new Date('2024-01-15');
      const formatted = formatDate(date);
      expect(formatted).toMatch(/\d{1,2} Jan \d{4}/);
    });
  });

  describe('formatRelativeTime', () => {
    beforeAll(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2024-01-01T12:00:00Z'));
    });

    afterAll(() => {
      jest.useRealTimers();
    });

    it('formats recent times', () => {
      const recentDate = new Date('2024-01-01T11:59:00Z');
      expect(formatRelativeTime(recentDate)).toBe('1min ago');
    });

    it('formats older dates as regular dates', () => {
      const oldDate = new Date('2023-12-01T12:00:00Z');
      const formatted = formatRelativeTime(oldDate);
      expect(formatted).toMatch(/\d{1,2} Dec \d{4}/);
    });
  });

  describe('isValidEmail', () => {
    it('validates email formats', () => {
      expect(isValidEmail('user@example.com')).toBe(true);
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('')).toBe(false);
    });
  });

  describe('generateId', () => {
    it('generates unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
      expect(typeof id1).toBe('string');
      expect(id1.length).toBeGreaterThan(0);
    });
  });

  describe('capitalizeFirst', () => {
    it('capitalizes first letter and lowercases the rest', () => {
      expect(capitalizeFirst('hello')).toBe('Hello');
      expect(capitalizeFirst('HELLO')).toBe('Hello');
      expect(capitalizeFirst('')).toBe('');
    });
  });
});
