/**
 * StringFormatter - Utility class for string manipulation and formatting
 * Provides methods for common string operations including truncation, capitalization,
 * slugification, and case conversion.
 */
export declare class StringFormatter {
    /**
     * Truncates a string to the specified length and adds an ellipsis if truncated
     * @param str - The string to truncate
     * @param maxLength - Maximum length of the output string (including ellipsis)
     * @param ellipsis - The ellipsis string to append (default: '...')
     * @returns The truncated string with ellipsis if needed
     * @throws Error if maxLength is less than ellipsis length
     */
    static truncate(str: string, maxLength: number, ellipsis?: string): string;
    /**
     * Capitalizes the first letter of a string and converts the rest to lowercase
     * @param str - The string to capitalize
     * @returns The capitalized string
     * @throws Error if input is not a string
     */
    static capitalize(str: string): string;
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
    static slugify(str: string): string;
    /**
     * Converts camelCase strings to kebab-case
     * @param str - The camelCase string to convert
     * @returns The kebab-case string
     * @throws Error if input is not a string
     */
    static camelToKebab(str: string): string;
    /**
     * Converts kebab-case strings to camelCase
     * @param str - The kebab-case string to convert
     * @returns The camelCase string
     * @throws Error if input is not a string
     */
    static kebabToCamel(str: string): string;
    /**
     * Converts a string to Title Case (capitalizes first letter of each word)
     * @param str - The string to convert to title case
     * @returns The title case string
     * @throws Error if input is not a string
     */
    static toTitleCase(str: string): string;
}
//# sourceMappingURL=StringFormatter.d.ts.map