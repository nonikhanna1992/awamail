const { DateHelper } = require('../src/utils/DateHelper.ts');

describe('DateHelper Tests', () => {

  describe('format_iso method', () => {
    test('TC-001: Should format Date object to ISO string', () => {
      const date = new Date('2023-12-25T10:30:45.123Z');
      const result = DateHelper.format_iso(date);
      expect(result).toBe('2023-12-25T10:30:45.123Z');
    });

    test('TC-002: Should format timestamp number to ISO string', () => {
      const timestamp = 1703505045123; // 2023-12-25T11:50:45.123Z
      const result = DateHelper.format_iso(timestamp);
      expect(result).toBe('2023-12-25T11:50:45.123Z');
    });

    test('TC-003: Should format date string to ISO string', () => {
      const dateString = '2023-12-25T10:30:45.123Z';
      const result = DateHelper.format_iso(dateString);
      expect(result).toBe('2023-12-25T10:30:45.123Z');
    });

    test('TC-004: Should throw error for null input', () => {
      expect(() => DateHelper.format_iso(null)).toThrow('Date cannot be null or undefined');
    });

    test('TC-005: Should throw error for undefined input', () => {
      expect(() => DateHelper.format_iso(undefined)).toThrow('Date cannot be null or undefined');
    });

    test('TC-006: Should throw error for invalid date string', () => {
      expect(() => DateHelper.format_iso('invalid-date')).toThrow('Invalid date provided');
    });

    test('TC-007: Should throw error for invalid type', () => {
      expect(() => DateHelper.format_iso(true)).toThrow('Date must be a Date object, number (timestamp), or string');
    });

    test('TC-008: Should throw error for invalid Date object', () => {
      const invalidDate = new Date('invalid');
      expect(() => DateHelper.format_iso(invalidDate)).toThrow('Invalid date provided');
    });

    test('TC-009: Should handle edge case - epoch time', () => {
      const result = DateHelper.format_iso(0);
      expect(result).toBe('1970-01-01T00:00:00.000Z');
    });

    test('TC-010: Should handle future dates', () => {
      const futureDate = new Date('2030-01-01T00:00:00.000Z');
      const result = DateHelper.format_iso(futureDate);
      expect(result).toBe('2030-01-01T00:00:00.000Z');
    });
  });

  describe('parse_date method', () => {
    test('TC-011: Should parse ISO date string', () => {
      const result = DateHelper.parse_date('2023-12-25T10:30:45.123Z');
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).toBe(new Date('2023-12-25T10:30:45.123Z').getTime());
    });

    test('TC-012: Should parse simple date string YYYY-MM-DD', () => {
      const result = DateHelper.parse_date('2023-12-25');
      expect(result).toBeInstanceOf(Date);
      expect(result.getFullYear()).toBe(2023);
      expect(result.getMonth()).toBe(11); // December = 11
      expect(result.getDate()).toBe(25);
    });

    test('TC-013: Should parse MM/DD/YYYY format', () => {
      const result = DateHelper.parse_date('12/25/2023');
      expect(result).toBeInstanceOf(Date);
      expect(result.getFullYear()).toBe(2023);
      expect(result.getMonth()).toBe(11); // December = 11
      expect(result.getDate()).toBe(25);
    });

    test('TC-014: Should parse natural language date', () => {
      const result = DateHelper.parse_date('Dec 25, 2023');
      expect(result).toBeInstanceOf(Date);
      expect(result.getFullYear()).toBe(2023);
      expect(result.getMonth()).toBe(11);
      expect(result.getDate()).toBe(25);
    });

    test('TC-015: Should throw error for non-string input', () => {
      expect(() => DateHelper.parse_date(123)).toThrow('Date string must be a string');
    });

    test('TC-016: Should throw error for empty string', () => {
      expect(() => DateHelper.parse_date('')).toThrow('Date string cannot be empty');
    });

    test('TC-017: Should throw error for whitespace-only string', () => {
      expect(() => DateHelper.parse_date('   ')).toThrow('Date string cannot be empty');
    });

    test('TC-018: Should throw error for unparseable string', () => {
      expect(() => DateHelper.parse_date('not-a-date')).toThrow('Unable to parse date string: \'not-a-date\'');
    });

    test('TC-019: Should parse DD-MM-YYYY format', () => {
      const result = DateHelper.parse_date('25-12-2023');
      expect(result).toBeInstanceOf(Date);
      expect(result.getFullYear()).toBe(2023);
      expect(result.getMonth()).toBe(11);
      expect(result.getDate()).toBe(25);
    });

    test('TC-020: Should parse single digit dates', () => {
      const result = DateHelper.parse_date('1/5/2023');
      expect(result).toBeInstanceOf(Date);
      expect(result.getFullYear()).toBe(2023);
      expect(result.getMonth()).toBe(0); // January = 0
      expect(result.getDate()).toBe(5);
    });
  });

  describe('days_between method', () => {
    test('TC-021: Should calculate positive days between dates', () => {
      const startDate = new Date('2023-12-20');
      const endDate = new Date('2023-12-25');
      const result = DateHelper.days_between(startDate, endDate);
      expect(result).toBe(5);
    });

    test('TC-022: Should calculate negative days between dates', () => {
      const startDate = new Date('2023-12-25');
      const endDate = new Date('2023-12-20');
      const result = DateHelper.days_between(startDate, endDate);
      expect(result).toBe(-5);
    });

    test('TC-023: Should return zero for same date', () => {
      const date = new Date('2023-12-25');
      const result = DateHelper.days_between(date, date);
      expect(result).toBe(0);
    });

    test('TC-024: Should work with date strings', () => {
      const result = DateHelper.days_between('2023-12-20', '2023-12-25');
      expect(result).toBe(5);
    });

    test('TC-025: Should work with timestamps', () => {
      const start = new Date('2023-12-20').getTime();
      const end = new Date('2023-12-25').getTime();
      const result = DateHelper.days_between(start, end);
      expect(result).toBe(5);
    });

    test('TC-026: Should throw error for null start date', () => {
      const endDate = new Date('2023-12-25');
      expect(() => DateHelper.days_between(null, endDate)).toThrow('Start date cannot be null or undefined');
    });

    test('TC-027: Should throw error for undefined end date', () => {
      const startDate = new Date('2023-12-25');
      expect(() => DateHelper.days_between(startDate, undefined)).toThrow('End date cannot be null or undefined');
    });

    test('TC-028: Should handle leap year calculations', () => {
      const result = DateHelper.days_between('2024-02-28', '2024-03-01');
      expect(result).toBe(2); // 2024 is a leap year
    });

    test('TC-029: Should handle year boundary', () => {
      const result = DateHelper.days_between('2023-12-30', '2024-01-02');
      expect(result).toBe(3);
    });

    test('TC-030: Should handle large date ranges', () => {
      const result = DateHelper.days_between('2020-01-01', '2023-01-01');
      expect(result).toBe(1096); // 3 years including leap year 2020
    });
  });

  describe('format_readable method', () => {
    const testDate = new Date('2023-12-25T10:30:45.123Z');

    test('TC-031: Should format with default medium style', () => {
      const result = DateHelper.format_readable(testDate);
      expect(result).toBe('Dec 25, 2023');
    });

    test('TC-032: Should format with short style', () => {
      const result = DateHelper.format_readable(testDate, 'short');
      expect(result).toBe('12/25/2023');
    });

    test('TC-033: Should format with medium style', () => {
      const result = DateHelper.format_readable(testDate, 'medium');
      expect(result).toBe('Dec 25, 2023');
    });

    test('TC-034: Should format with long style', () => {
      const result = DateHelper.format_readable(testDate, 'long');
      expect(result).toBe('December 25, 2023');
    });

    test('TC-035: Should format with full style', () => {
      const result = DateHelper.format_readable(testDate, 'full');
      expect(result).toBe('Monday, December 25, 2023');
    });

    test('TC-036: Should throw error for invalid format', () => {
      expect(() => DateHelper.format_readable(testDate, 'invalid')).toThrow('Format must be one of: short, medium, long, full');
    });

    test('TC-037: Should work with string input', () => {
      const result = DateHelper.format_readable('2023-12-25', 'short');
      expect(result).toBe('12/25/2023');
    });

    test('TC-038: Should work with timestamp', () => {
      const timestamp = new Date('2023-12-25').getTime();
      const result = DateHelper.format_readable(timestamp, 'medium');
      expect(result).toBe('Dec 25, 2023');
    });
  });

  describe('is_valid_date method', () => {
    test('TC-039: Should return true for valid Date object', () => {
      const result = DateHelper.is_valid_date(new Date('2023-12-25'));
      expect(result).toBe(true);
    });

    test('TC-040: Should return false for invalid Date object', () => {
      const result = DateHelper.is_valid_date(new Date('invalid'));
      expect(result).toBe(false);
    });

    test('TC-041: Should return true for valid timestamp', () => {
      const result = DateHelper.is_valid_date(1703462400000);
      expect(result).toBe(true);
    });

    test('TC-042: Should return true for valid date string', () => {
      const result = DateHelper.is_valid_date('2023-12-25');
      expect(result).toBe(true);
    });

    test('TC-043: Should return false for invalid string', () => {
      const result = DateHelper.is_valid_date('not-a-date');
      expect(result).toBe(false);
    });

    test('TC-044: Should return false for null', () => {
      const result = DateHelper.is_valid_date(null);
      expect(result).toBe(false);
    });

    test('TC-045: Should return false for undefined', () => {
      const result = DateHelper.is_valid_date(undefined);
      expect(result).toBe(false);
    });
  });

  describe('add_days method', () => {
    test('TC-046: Should add positive days', () => {
      const date = new Date('2023-12-20');
      const result = DateHelper.add_days(date, 5);
      expect(result.getTime()).toBe(new Date('2023-12-25').getTime());
    });

    test('TC-047: Should subtract days with negative input', () => {
      const date = new Date('2023-12-25');
      const result = DateHelper.add_days(date, -5);
      expect(result.getTime()).toBe(new Date('2023-12-20').getTime());
    });

    test('TC-048: Should handle zero days', () => {
      const date = new Date('2023-12-25');
      const result = DateHelper.add_days(date, 0);
      expect(result.getTime()).toBe(date.getTime());
    });

    test('TC-049: Should work with date string', () => {
      const result = DateHelper.add_days('2023-12-20', 5);
      expect(result.getTime()).toBe(new Date('2023-12-25').getTime());
    });

    test('TC-050: Should throw error for invalid days parameter', () => {
      const date = new Date('2023-12-25');
      expect(() => DateHelper.add_days(date, 'invalid')).toThrow('Days must be a valid number');
    });
  });

  describe('get_week_start method', () => {
    test('TC-051: Should get week start for Monday', () => {
      const monday = new Date('2023-12-25'); // Monday
      const result = DateHelper.get_week_start(monday);
      const expected = new Date('2023-12-24'); // Previous Sunday
      expected.setHours(0, 0, 0, 0);
      expect(result.getTime()).toBe(expected.getTime());
    });

    test('TC-052: Should get week start for Sunday', () => {
      const sunday = new Date('2023-12-24'); // Sunday
      const result = DateHelper.get_week_start(sunday);
      const expected = new Date('2023-12-24'); // Same Sunday
      expected.setHours(0, 0, 0, 0);
      expect(result.getTime()).toBe(expected.getTime());
    });

    test('TC-053: Should set time to start of day', () => {
      const date = new Date('2023-12-25T15:30:45.123Z');
      const result = DateHelper.get_week_start(date);
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });

    test('TC-054: Should work with string input', () => {
      const result = DateHelper.get_week_start('2023-12-25');
      const expected = new Date('2023-12-24');
      expected.setHours(0, 0, 0, 0);
      expect(result.getTime()).toBe(expected.getTime());
    });
  });

  describe('get_month_start method', () => {
    test('TC-055: Should get month start for mid-month date', () => {
      const date = new Date('2023-12-25');
      const result = DateHelper.get_month_start(date);
      const expected = new Date('2023-12-01');
      expected.setHours(0, 0, 0, 0);
      expect(result.getTime()).toBe(expected.getTime());
    });

    test('TC-056: Should get month start for first day of month', () => {
      const date = new Date('2023-12-01');
      const result = DateHelper.get_month_start(date);
      const expected = new Date('2023-12-01');
      expected.setHours(0, 0, 0, 0);
      expect(result.getTime()).toBe(expected.getTime());
    });

    test('TC-057: Should set time to start of day', () => {
      const date = new Date('2023-12-25T15:30:45.123Z');
      const result = DateHelper.get_month_start(date);
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });

    test('TC-058: Should work with string input', () => {
      const result = DateHelper.get_month_start('2023-12-25');
      const expected = new Date('2023-12-01');
      expected.setHours(0, 0, 0, 0);
      expect(result.getTime()).toBe(expected.getTime());
    });

    test('TC-059: Should handle February in leap year', () => {
      const date = new Date('2024-02-29'); // Leap year
      const result = DateHelper.get_month_start(date);
      const expected = new Date('2024-02-01');
      expected.setHours(0, 0, 0, 0);
      expect(result.getTime()).toBe(expected.getTime());
    });

    test('TC-060: Should handle year boundaries', () => {
      const date = new Date('2024-01-15');
      const result = DateHelper.get_month_start(date);
      const expected = new Date('2024-01-01');
      expected.setHours(0, 0, 0, 0);
      expect(result.getTime()).toBe(expected.getTime());
    });
  });

  describe('Error handling and edge cases', () => {
    test('TC-061: Should handle very large timestamps', () => {
      const largeTimestamp = 8640000000000000; // Max safe date
      const result = DateHelper.format_iso(largeTimestamp);
      expect(result).toBe('+275760-09-13T00:00:00.000Z');
    });

    test('TC-062: Should handle negative timestamps', () => {
      const negativeTimestamp = -86400000; // Dec 31, 1969
      const result = DateHelper.format_iso(negativeTimestamp);
      expect(result).toBe('1969-12-31T00:00:00.000Z');
    });

    test('TC-063: Should preserve original date object when adding days', () => {
      const originalDate = new Date('2023-12-25');
      const originalTime = originalDate.getTime();
      DateHelper.add_days(originalDate, 5);
      expect(originalDate.getTime()).toBe(originalTime);
    });

    test('TC-064: Should handle month rollover when adding days', () => {
      const date = new Date('2023-12-30');
      const result = DateHelper.add_days(date, 5);
      expect(result.getTime()).toBe(new Date('2024-01-04').getTime());
    });

    test('TC-065: Should handle daylight saving time transitions', () => {
      const springForward = new Date('2023-03-11'); // DST begins in US
      const result = DateHelper.add_days(springForward, 1);
      expect(result.getTime()).toBe(new Date('2023-03-12').getTime());
    });
  });
});