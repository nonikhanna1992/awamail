// Import directly from TypeScript source using ts-jest
const { StringFormatter } = require('../src/utils/StringFormatter.ts');

describe('StringFormatter Tests', () => {
  describe('truncate method', () => {
    test('TC-001: Should truncate string longer than maxLength', () => {
      const result = StringFormatter.truncate('Hello World', 8);
      expect(result).toBe('Hello...');
    });

    test('TC-002: Should return original string if shorter than maxLength', () => {
      const result = StringFormatter.truncate('Hello', 10);
      expect(result).toBe('Hello');
    });

    test('TC-003: Should return original string if equal to maxLength', () => {
      const result = StringFormatter.truncate('Hello', 5);
      expect(result).toBe('Hello');
    });

    test('TC-004: Should use custom ellipsis', () => {
      const result = StringFormatter.truncate('Hello World', 8, '***');
      expect(result).toBe('Hello***');
    });

    test('TC-005: Should handle empty string', () => {
      const result = StringFormatter.truncate('', 5);
      expect(result).toBe('');
    });

    test('TC-006: Should throw error for non-string input', () => {
      expect(() => StringFormatter.truncate(123, 5)).toThrow('Input must be a string');
    });

    test('TC-007: Should throw error for negative maxLength', () => {
      expect(() => StringFormatter.truncate('Hello', -1)).toThrow('Max length must be a non-negative number');
    });

    test('TC-008: Should throw error when maxLength is less than ellipsis length', () => {
      expect(() => StringFormatter.truncate('Hello', 2, '...')).toThrow('Max length must be at least the length of the ellipsis');
    });

    test('TC-009: Should handle maxLength equal to ellipsis length', () => {
      const result = StringFormatter.truncate('Hello World', 3, '...');
      expect(result).toBe('...');
    });
  });

  describe('capitalize method', () => {
    test('TC-010: Should capitalize first letter of lowercase string', () => {
      const result = StringFormatter.capitalize('hello world');
      expect(result).toBe('Hello world');
    });

    test('TC-011: Should capitalize first letter of uppercase string', () => {
      const result = StringFormatter.capitalize('HELLO WORLD');
      expect(result).toBe('Hello world');
    });

    test('TC-012: Should handle mixed case string', () => {
      const result = StringFormatter.capitalize('hELLO WoRLD');
      expect(result).toBe('Hello world');
    });

    test('TC-013: Should handle single character', () => {
      const result = StringFormatter.capitalize('h');
      expect(result).toBe('H');
    });

    test('TC-014: Should handle empty string', () => {
      const result = StringFormatter.capitalize('');
      expect(result).toBe('');
    });

    test('TC-015: Should handle string with numbers', () => {
      const result = StringFormatter.capitalize('hello123 WORLD');
      expect(result).toBe('Hello123 world');
    });

    test('TC-016: Should throw error for non-string input', () => {
      expect(() => StringFormatter.capitalize(123)).toThrow('Input must be a string');
    });
  });

  describe('slugify method', () => {
    test('TC-017: Should convert basic string to slug', () => {
      const result = StringFormatter.slugify('Hello World');
      expect(result).toBe('hello-world');
    });

    test('TC-018: Should handle special characters', () => {
      const result = StringFormatter.slugify('Hello, World! How are you?');
      expect(result).toBe('hello-world-how-are-you');
    });

    test('TC-019: Should handle multiple spaces', () => {
      const result = StringFormatter.slugify('Hello    World');
      expect(result).toBe('hello-world');
    });

    test('TC-020: Should handle leading and trailing spaces', () => {
      const result = StringFormatter.slugify('  Hello World  ');
      expect(result).toBe('hello-world');
    });

    test('TC-021: Should handle underscores', () => {
      const result = StringFormatter.slugify('Hello_World_Test');
      expect(result).toBe('hello-world-test');
    });

    test('TC-022: Should handle existing hyphens', () => {
      const result = StringFormatter.slugify('Hello---World');
      expect(result).toBe('hello-world');
    });

    test('TC-023: Should handle empty string', () => {
      const result = StringFormatter.slugify('');
      expect(result).toBe('');
    });

    test('TC-024: Should handle numbers', () => {
      const result = StringFormatter.slugify('Product 123 Version 2.0');
      expect(result).toBe('product-123-version-20');
    });

    test('TC-025: Should remove leading/trailing hyphens', () => {
      const result = StringFormatter.slugify('---Hello World---');
      expect(result).toBe('hello-world');
    });

    test('TC-026: Should throw error for non-string input', () => {
      expect(() => StringFormatter.slugify(123)).toThrow('Input must be a string');
    });
  });

  describe('camelToKebab method', () => {
    test('TC-027: Should convert simple camelCase to kebab-case', () => {
      const result = StringFormatter.camelToKebab('helloWorld');
      expect(result).toBe('hello-world');
    });

    test('TC-028: Should convert multiple camelCase words', () => {
      const result = StringFormatter.camelToKebab('thisIsAVeryLongVariableName');
      expect(result).toBe('this-is-a-very-long-variable-name');
    });

    test('TC-029: Should handle single word', () => {
      const result = StringFormatter.camelToKebab('hello');
      expect(result).toBe('hello');
    });

    test('TC-030: Should handle numbers in camelCase', () => {
      const result = StringFormatter.camelToKebab('version2Update');
      expect(result).toBe('version2-update');
    });

    test('TC-031: Should handle empty string', () => {
      const result = StringFormatter.camelToKebab('');
      expect(result).toBe('');
    });

    test('TC-032: Should handle consecutive uppercase letters', () => {
      const result = StringFormatter.camelToKebab('XMLHttpRequest');
      expect(result).toBe('xml-http-request');
    });

    test('TC-033: Should throw error for non-string input', () => {
      expect(() => StringFormatter.camelToKebab(123)).toThrow('Input must be a string');
    });
  });

  describe('kebabToCamel method', () => {
    test('TC-034: Should convert simple kebab-case to camelCase', () => {
      const result = StringFormatter.kebabToCamel('hello-world');
      expect(result).toBe('helloWorld');
    });

    test('TC-035: Should convert multiple kebab-case words', () => {
      const result = StringFormatter.kebabToCamel('this-is-a-very-long-variable-name');
      expect(result).toBe('thisIsAVeryLongVariableName');
    });

    test('TC-036: Should handle single word', () => {
      const result = StringFormatter.kebabToCamel('hello');
      expect(result).toBe('hello');
    });

    test('TC-037: Should handle numbers in kebab-case', () => {
      const result = StringFormatter.kebabToCamel('version-2-update');
      expect(result).toBe('version2Update');
    });

    test('TC-038: Should handle empty string', () => {
      const result = StringFormatter.kebabToCamel('');
      expect(result).toBe('');
    });

    test('TC-039: Should throw error for non-string input', () => {
      expect(() => StringFormatter.kebabToCamel(123)).toThrow('Input must be a string');
    });
  });

  describe('toTitleCase method', () => {
    test('TC-040: Should convert lowercase string to title case', () => {
      const result = StringFormatter.toTitleCase('hello world');
      expect(result).toBe('Hello World');
    });

    test('TC-041: Should convert uppercase string to title case', () => {
      const result = StringFormatter.toTitleCase('HELLO WORLD');
      expect(result).toBe('Hello World');
    });

    test('TC-042: Should handle mixed case string', () => {
      const result = StringFormatter.toTitleCase('hELLO WoRLD');
      expect(result).toBe('Hello World');
    });

    test('TC-043: Should handle single word', () => {
      const result = StringFormatter.toTitleCase('hello');
      expect(result).toBe('Hello');
    });

    test('TC-044: Should handle empty string', () => {
      const result = StringFormatter.toTitleCase('');
      expect(result).toBe('');
    });

    test('TC-045: Should handle string with numbers', () => {
      const result = StringFormatter.toTitleCase('version 2.0 update');
      expect(result).toBe('Version 2.0 Update');
    });

    test('TC-046: Should handle string with special characters', () => {
      const result = StringFormatter.toTitleCase('hello-world test_case');
      expect(result).toBe('Hello-World Test_case');
    });

    test('TC-047: Should throw error for non-string input', () => {
      expect(() => StringFormatter.toTitleCase(123)).toThrow('Input must be a string');
    });
  });

  describe('Edge Cases and Integration Tests', () => {
    test('TC-048: Should handle null input gracefully', () => {
      expect(() => StringFormatter.truncate(null, 5)).toThrow('Input must be a string');
      expect(() => StringFormatter.capitalize(null)).toThrow('Input must be a string');
      expect(() => StringFormatter.slugify(null)).toThrow('Input must be a string');
      expect(() => StringFormatter.camelToKebab(null)).toThrow('Input must be a string');
      expect(() => StringFormatter.kebabToCamel(null)).toThrow('Input must be a string');
      expect(() => StringFormatter.toTitleCase(null)).toThrow('Input must be a string');
    });

    test('TC-049: Should handle undefined input gracefully', () => {
      expect(() => StringFormatter.truncate(undefined, 5)).toThrow('Input must be a string');
      expect(() => StringFormatter.capitalize(undefined)).toThrow('Input must be a string');
      expect(() => StringFormatter.slugify(undefined)).toThrow('Input must be a string');
      expect(() => StringFormatter.camelToKebab(undefined)).toThrow('Input must be a string');
      expect(() => StringFormatter.kebabToCamel(undefined)).toThrow('Input must be a string');
      expect(() => StringFormatter.toTitleCase(undefined)).toThrow('Input must be a string');
    });

    test('TC-050: Should chain methods together', () => {
      const input = 'Hello World Test';
      const camelCase = StringFormatter.kebabToCamel(StringFormatter.slugify(input));
      expect(camelCase).toBe('helloWorldTest');
    });
  });
});