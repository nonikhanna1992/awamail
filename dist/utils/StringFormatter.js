"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StringFormatter = void 0;
/**
 * StringFormatter - Utility class for string manipulation and formatting
 * Provides methods for common string operations including truncation, capitalization,
 * slugification, and case conversion.
 */
class StringFormatter {
    /**
     * Truncates a string to the specified length and adds an ellipsis if truncated
     * @param str - The string to truncate
     * @param maxLength - Maximum length of the output string (including ellipsis)
     * @param ellipsis - The ellipsis string to append (default: '...')
     * @returns The truncated string with ellipsis if needed
     * @throws Error if maxLength is less than ellipsis length
     */
    static truncate(str, maxLength, ellipsis = '...') {
        if (typeof str !== 'string') {
            throw new Error('Input must be a string');
        }
        if (typeof maxLength !== 'number' || maxLength < 0) {
            throw new Error('Max length must be a non-negative number');
        }
        if (maxLength < ellipsis.length) {
            throw new Error('Max length must be at least the length of the ellipsis');
        }
        if (str.length <= maxLength) {
            return str;
        }
        return str.slice(0, maxLength - ellipsis.length) + ellipsis;
    }
    /**
     * Capitalizes the first letter of a string and converts the rest to lowercase
     * @param str - The string to capitalize
     * @returns The capitalized string
     * @throws Error if input is not a string
     */
    static capitalize(str) {
        if (typeof str !== 'string') {
            throw new Error('Input must be a string');
        }
        if (str.length === 0) {
            return str;
        }
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }
    /**
     * Converts a string to a URL-friendly slug
     * - Converts to lowercase
     * - Replaces spaces and special characters with hyphens
     * - Removes consecutive hyphens
     * - Trims leading and trailing hyphens
     * @param str - The string to slugify
     * @returns The slugified string
     * @throws Error if input is not a string
     */
    static slugify(str) {
        if (typeof str !== 'string') {
            throw new Error('Input must be a string');
        }
        return str
            .toLowerCase() // Convert to lowercase
            .trim() // Remove leading/trailing whitespace
            .replace(/[^\w\s-]/g, '') // Remove special characters except word chars, spaces, and hyphens
            .replace(/[\s_-]+/g, '-') // Replace spaces, underscores, and multiple hyphens with single hyphen
            .replace(/^-+|-+$/g, ''); // Remove leading and trailing hyphens
    }
    /**
     * Converts camelCase strings to kebab-case
     * @param str - The camelCase string to convert
     * @returns The kebab-case string
     * @throws Error if input is not a string
     */
    static camelToKebab(str) {
        if (typeof str !== 'string') {
            throw new Error('Input must be a string');
        }
        return str
            .replace(/([a-z0-9])([A-Z])/g, '$1-$2') // Insert hyphen before uppercase letters (lowercase/number followed by uppercase)
            .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2') // Handle consecutive uppercase letters (e.g., XMLHttp -> XML-Http)
            .toLowerCase(); // Convert to lowercase
    }
    /**
     * Converts kebab-case strings to camelCase
     * @param str - The kebab-case string to convert
     * @returns The camelCase string
     * @throws Error if input is not a string
     */
    static kebabToCamel(str) {
        if (typeof str !== 'string') {
            throw new Error('Input must be a string');
        }
        return str
            .toLowerCase()
            .replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase()); // Handle letters and numbers
    }
    /**
     * Converts a string to Title Case (capitalizes first letter of each word)
     * @param str - The string to convert to title case
     * @returns The title case string
     * @throws Error if input is not a string
     */
    static toTitleCase(str) {
        if (typeof str !== 'string') {
            throw new Error('Input must be a string');
        }
        return str
            .toLowerCase()
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    }
}
exports.StringFormatter = StringFormatter;
//# sourceMappingURL=StringFormatter.js.map