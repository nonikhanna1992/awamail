# StringFormatter Utility Class

A comprehensive utility class for string manipulation and formatting operations. This library provides methods for common string transformations including truncation, capitalization, slugification, and case conversions.

## Features

- **Truncate**: Shorten strings with customizable ellipsis
- **Capitalize**: Capitalize first letter of strings
- **Slugify**: Convert strings to URL-friendly slugs
- **Case Conversion**: Convert between camelCase and kebab-case
- **Title Case**: Convert strings to Title Case
- **Type Safety**: Full TypeScript support with comprehensive error handling

## Installation

```bash
npm install
```

## Usage

### Basic Import

```typescript
import { StringFormatter } from './src/utils/StringFormatter';
```

### Methods

#### `truncate(str: string, maxLength: number, ellipsis?: string): string`

Truncates a string to the specified length and adds an ellipsis if needed.

```typescript
StringFormatter.truncate('Hello World', 8);          // "Hello..."
StringFormatter.truncate('Hello World', 8, '***');   // "Hello***"
StringFormatter.truncate('Hello', 10);               // "Hello"
```

**Parameters:**
- `str` - The string to truncate
- `maxLength` - Maximum length of the output string (including ellipsis)
- `ellipsis` - Custom ellipsis string (default: "...")

#### `capitalize(str: string): string`

Capitalizes the first letter of a string and converts the rest to lowercase.

```typescript
StringFormatter.capitalize('hello world');    // "Hello world"
StringFormatter.capitalize('HELLO WORLD');    // "Hello world"
StringFormatter.capitalize('hELLO WoRLD');    // "Hello world"
```

#### `slugify(str: string): string`

Converts a string to a URL-friendly slug.

```typescript
StringFormatter.slugify('Hello World');              // "hello-world"
StringFormatter.slugify('Hello, World! How are you?'); // "hello-world-how-are-you"
StringFormatter.slugify('Product 123 Version 2.0');   // "product-123-version-20"
```

**Features:**
- Converts to lowercase
- Replaces spaces and special characters with hyphens
- Removes consecutive hyphens
- Trims leading and trailing hyphens

#### `camelToKebab(str: string): string`

Converts camelCase strings to kebab-case.

```typescript
StringFormatter.camelToKebab('helloWorld');           // "hello-world"
StringFormatter.camelToKebab('thisIsAVeryLongName');  // "this-is-a-very-long-name"
StringFormatter.camelToKebab('XMLHttpRequest');       // "x-m-l-http-request"
```

#### `kebabToCamel(str: string): string`

Converts kebab-case strings to camelCase.

```typescript
StringFormatter.kebabToCamel('hello-world');              // "helloWorld"
StringFormatter.kebabToCamel('this-is-a-very-long-name'); // "thisIsAVeryLongName"
StringFormatter.kebabToCamel('version-2-update');         // "version2Update"
```

#### `toTitleCase(str: string): string`

Converts strings to Title Case (capitalizes first letter of each word).

```typescript
StringFormatter.toTitleCase('hello world');          // "Hello World"
StringFormatter.toTitleCase('HELLO WORLD');          // "Hello World"
StringFormatter.toTitleCase('version 2.0 update');   // "Version 2.0 Update"
```

## Error Handling

All methods include comprehensive error handling:

- **Type Validation**: Throws `Error` if input is not a string
- **Parameter Validation**: Validates numeric parameters (e.g., negative maxLength)
- **Edge Case Handling**: Gracefully handles empty strings, null, and undefined inputs

```typescript
// Error examples
StringFormatter.truncate(123, 5);        // Error: Input must be a string
StringFormatter.truncate('Hello', -1);   // Error: Max length must be a non-negative number
StringFormatter.capitalize(null);        // Error: Input must be a string
```

## Testing

Run the comprehensive test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

The test suite includes 50+ test cases covering:
- Normal functionality
- Edge cases
- Error conditions
- Type validation
- Integration scenarios

## Development

### Build the project

```bash
npm run build
```

### Development mode

```bash
npm run dev
```

## Project Structure

```
src/
└── utils/
    └── StringFormatter.ts    # Main utility class

tests/
└── StringFormatter.test.js  # Comprehensive test suite

package.json                 # Project configuration
tsconfig.json               # TypeScript configuration
README.md                   # Documentation
```

## API Reference

### Class: `StringFormatter`

A static utility class providing string manipulation methods.

**Methods:**
- `static truncate(str: string, maxLength: number, ellipsis?: string): string`
- `static capitalize(str: string): string`
- `static slugify(str: string): string`
- `static camelToKebab(str: string): string`
- `static kebabToCamel(str: string): string`
- `static toTitleCase(str: string): string`

**Error Handling:**
All methods throw `Error` with descriptive messages for invalid inputs.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Write tests for your changes
4. Ensure all tests pass (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Changelog

### v1.0.0
- Initial release
- Added `truncate` method with customizable ellipsis
- Added `capitalize` method
- Added `slugify` method for URL-friendly strings
- Added `camelToKebab` and `kebabToCamel` case conversion methods
- Added `toTitleCase` method
- Comprehensive test suite with 50+ test cases
- Full TypeScript support
- Complete error handling and validation
