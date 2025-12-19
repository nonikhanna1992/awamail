/**
 * DateHelper - Utility class for date manipulation and formatting
 *
 * Provides static methods for common date operations including formatting,
 * parsing, date arithmetic, and validation. All methods handle edge cases
 * and provide clear error messages for invalid inputs.
 *
 * @example
 * ```typescript
 * // Format a date to ISO string
 * const isoDate = DateHelper.format_iso(new Date());
 *
 * // Parse a date string
 * const date = DateHelper.parse_date('2023-12-25');
 *
 * // Calculate days between dates
 * const days = DateHelper.days_between(startDate, endDate);
 * ```
 */
export class DateHelper {
  /**
   * Formats a date to ISO 8601 string format (YYYY-MM-DDTHH:mm:ss.sssZ)
   *
   * @param date - The date to format (Date object, timestamp, or valid date string)
   * @returns ISO 8601 formatted string in UTC timezone
   * @throws Error if the input is not a valid date
   *
   * @example
   * ```typescript
   * DateHelper.format_iso(new Date('2023-12-25')); // '2023-12-25T00:00:00.000Z'
   * DateHelper.format_iso(1703462400000); // '2023-12-25T00:00:00.000Z'
   * ```
   */
  public static format_iso(date: Date | number | string): string {
    if (date === null || date === undefined) {
      throw new Error('Date cannot be null or undefined');
    }

    let dateObj: Date;

    if (date instanceof Date) {
      dateObj = date;
    } else if (typeof date === 'number') {
      dateObj = new Date(date);
    } else if (typeof date === 'string') {
      dateObj = new Date(date);
    } else {
      throw new Error('Date must be a Date object, number (timestamp), or string');
    }

    if (isNaN(dateObj.getTime())) {
      throw new Error('Invalid date provided');
    }

    return dateObj.toISOString();
  }

  /**
   * Parses various date string formats into a Date object
   *
   * Supports common formats including:
   * - ISO 8601: '2023-12-25T10:30:00Z'
   * - Date only: '2023-12-25', '12/25/2023', '25-12-2023'
   * - Natural language: 'Dec 25, 2023', 'December 25, 2023'
   *
   * @param dateString - The date string to parse
   * @returns Parsed Date object
   * @throws Error if the string cannot be parsed into a valid date
   *
   * @example
   * ```typescript
   * DateHelper.parse_date('2023-12-25'); // Date object for Dec 25, 2023
   * DateHelper.parse_date('12/25/2023'); // Date object for Dec 25, 2023
   * ```
   */
  public static parse_date(dateString: string): Date {
    if (typeof dateString !== 'string') {
      throw new Error('Date string must be a string');
    }

    if (dateString.trim() === '') {
      throw new Error('Date string cannot be empty');
    }

    // Try parsing with native Date constructor
    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
      // Try alternative parsing for common formats
      const normalizedString = this.normalizeeDateString(dateString);
      const alternativeDate = new Date(normalizedString);

      if (isNaN(alternativeDate.getTime())) {
        throw new Error(`Unable to parse date string: '${dateString}'`);
      }

      return alternativeDate;
    }

    return date;
  }

  /**
   * Calculates the number of days between two dates
   *
   * Returns positive number if endDate is after startDate,
   * negative if endDate is before startDate, zero if same day.
   *
   * @param startDate - The starting date (Date object, timestamp, or string)
   * @param endDate - The ending date (Date object, timestamp, or string)
   * @returns Number of days between the dates (can be negative)
   * @throws Error if either date is invalid
   *
   * @example
   * ```typescript
   * const start = new Date('2023-12-20');
   * const end = new Date('2023-12-25');
   * DateHelper.days_between(start, end); // 5
   * DateHelper.days_between(end, start); // -5
   * ```
   */
  public static days_between(startDate: Date | number | string, endDate: Date | number | string): number {
    if (startDate === null || startDate === undefined) {
      throw new Error('Start date cannot be null or undefined');
    }
    if (endDate === null || endDate === undefined) {
      throw new Error('End date cannot be null or undefined');
    }

    const start = this.toDateObject(startDate, 'startDate');
    const end = this.toDateObject(endDate, 'endDate');

    // Calculate difference in milliseconds
    const timeDifference = end.getTime() - start.getTime();

    // Convert to days (1 day = 24 * 60 * 60 * 1000 milliseconds)
    const daysDifference = timeDifference / (1000 * 60 * 60 * 24);

    // Round to handle potential floating point precision issues
    return Math.round(daysDifference);
  }

  /**
   * Formats a date into a human-readable string
   *
   * @param date - The date to format (Date object, timestamp, or string)
   * @param format - Format style: 'short', 'medium', 'long', or 'full'
   * @returns Human-readable date string
   * @throws Error if the date is invalid
   *
   * @example
   * ```typescript
   * const date = new Date('2023-12-25');
   * DateHelper.format_readable(date, 'short'); // '12/25/2023'
   * DateHelper.format_readable(date, 'long');  // 'December 25, 2023'
   * ```
   */
  public static format_readable(date: Date | number | string, format: 'short' | 'medium' | 'long' | 'full' = 'medium'): string {
    const dateObj = this.toDateObject(date, 'date');

    const options: Intl.DateTimeFormatOptions = {
      timeZone: 'UTC'
    };

    switch (format) {
      case 'short':
        options.year = 'numeric';
        options.month = 'numeric';
        options.day = 'numeric';
        break;
      case 'medium':
        options.year = 'numeric';
        options.month = 'short';
        options.day = 'numeric';
        break;
      case 'long':
        options.year = 'numeric';
        options.month = 'long';
        options.day = 'numeric';
        break;
      case 'full':
        options.weekday = 'long';
        options.year = 'numeric';
        options.month = 'long';
        options.day = 'numeric';
        break;
      default:
        throw new Error('Format must be one of: short, medium, long, full');
    }

    return dateObj.toLocaleDateString('en-US', options);
  }

  /**
   * Validates if a value represents a valid date
   *
   * @param date - The value to validate
   * @returns True if the value represents a valid date, false otherwise
   *
   * @example
   * ```typescript
   * DateHelper.is_valid_date(new Date()); // true
   * DateHelper.is_valid_date('2023-12-25'); // true
   * DateHelper.is_valid_date('invalid'); // false
   * ```
   */
  public static is_valid_date(date: any): boolean {
    if (date === null || date === undefined) {
      return false;
    }

    try {
      const dateObj = this.toDateObject(date, 'date');
      return !isNaN(dateObj.getTime());
    } catch {
      return false;
    }
  }

  /**
   * Adds or subtracts days from a date
   *
   * @param date - The starting date (Date object, timestamp, or string)
   * @param days - Number of days to add (positive) or subtract (negative)
   * @returns New Date object with days added/subtracted
   * @throws Error if the date is invalid
   *
   * @example
   * ```typescript
   * const date = new Date('2023-12-20');
   * DateHelper.add_days(date, 5); // Date for Dec 25, 2023
   * DateHelper.add_days(date, -3); // Date for Dec 17, 2023
   * ```
   */
  public static add_days(date: Date | number | string, days: number): Date {
    if (typeof days !== 'number' || isNaN(days)) {
      throw new Error('Days must be a valid number');
    }

    const dateObj = this.toDateObject(date, 'date');
    const result = new Date(dateObj);
    result.setDate(result.getDate() + days);

    return result;
  }

  /**
   * Gets the start of the week (Sunday) for a given date
   *
   * @param date - The date to find the week start for
   * @returns Date object representing the start of the week (Sunday at 00:00:00)
   * @throws Error if the date is invalid
   *
   * @example
   * ```typescript
   * const date = new Date('2023-12-25'); // Monday
   * DateHelper.get_week_start(date); // Sunday, Dec 24, 2023
   * ```
   */
  public static get_week_start(date: Date | number | string): Date {
    const dateObj = this.toDateObject(date, 'date');
    const result = new Date(dateObj);

    // Get day of week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    const dayOfWeek = result.getDay();

    // Subtract days to get to Sunday
    result.setDate(result.getDate() - dayOfWeek);

    // Set time to start of day
    result.setHours(0, 0, 0, 0);

    return result;
  }

  /**
   * Gets the start of the month for a given date
   *
   * @param date - The date to find the month start for
   * @returns Date object representing the start of the month (1st day at 00:00:00)
   * @throws Error if the date is invalid
   *
   * @example
   * ```typescript
   * const date = new Date('2023-12-25');
   * DateHelper.get_month_start(date); // Dec 1, 2023
   * ```
   */
  public static get_month_start(date: Date | number | string): Date {
    const dateObj = this.toDateObject(date, 'date');
    const result = new Date(dateObj);

    // Set to first day of month
    result.setDate(1);

    // Set time to start of day
    result.setHours(0, 0, 0, 0);

    return result;
  }

  /**
   * Private helper to convert various date inputs to Date object
   *
   * @private
   * @param date - The date input to convert
   * @param parameterName - Name of the parameter for error messages
   * @returns Date object
   * @throws Error if conversion fails
   */
  private static toDateObject(date: Date | number | string, parameterName: string): Date {
    let dateObj: Date;

    if (date instanceof Date) {
      dateObj = date;
    } else if (typeof date === 'number') {
      dateObj = new Date(date);
    } else if (typeof date === 'string') {
      dateObj = this.parse_date(date);
    } else {
      throw new Error(`${parameterName} must be a Date object, number (timestamp), or string`);
    }

    if (isNaN(dateObj.getTime())) {
      throw new Error(`Invalid ${parameterName} provided`);
    }

    return dateObj;
  }

  /**
   * Private helper to normalize date strings for better parsing
   *
   * @private
   * @param dateString - The date string to normalize
   * @returns Normalized date string
   */
  private static normalizeeDateString(dateString: string): string {
    // Handle DD/MM/YYYY and MM/DD/YYYY formats
    const slashPattern = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
    const dashPattern = /^(\d{1,2})-(\d{1,2})-(\d{4})$/;

    if (slashPattern.test(dateString)) {
      const [, first, second, year] = dateString.match(slashPattern)!;
      // Assume MM/DD/YYYY format (US standard)
      return `${year}-${first.padStart(2, '0')}-${second.padStart(2, '0')}`;
    }

    if (dashPattern.test(dateString)) {
      const [, first, second, year] = dateString.match(dashPattern)!;
      // Assume DD-MM-YYYY format (European standard)
      return `${year}-${second.padStart(2, '0')}-${first.padStart(2, '0')}`;
    }

    return dateString;
  }
}