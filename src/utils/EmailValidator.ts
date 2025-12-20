/**
 * EmailValidator - A comprehensive utility class for validating email addresses
 *
 * This utility provides methods to validate email addresses according to RFC 5322 standards
 * with practical considerations for real-world usage. It supports both strict RFC compliance
 * and more lenient validation for common use cases.
 *
 * @author Bonzai Task Execution System
 * @version 1.0.0
 */
export class EmailValidator {

    /**
     * RFC 5322 compliant regex pattern for email validation
     * This pattern covers most common email formats while being practical for real-world usage
     */
    private static readonly RFC_5322_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    /**
     * More strict regex pattern for conservative email validation
     * Allows only alphanumeric characters, dots, hyphens, and underscores
     */
    private static readonly STRICT_PATTERN = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    /**
     * Maximum length for email addresses according to RFC 5321
     */
    private static readonly MAX_EMAIL_LENGTH = 254;

    /**
     * Maximum length for local part (before @) according to RFC 5321
     */
    private static readonly MAX_LOCAL_PART_LENGTH = 64;

    /**
     * Maximum length for domain part (after @) according to RFC 5321
     */
    private static readonly MAX_DOMAIN_PART_LENGTH = 253;

    /**
     * List of common disposable email domains for filtering
     */
    private static readonly DISPOSABLE_DOMAINS = new Set([
        '10minutemail.com', 'tempmail.org', 'guerrillamail.com', 'mailinator.com',
        'yopmail.com', 'temp-mail.org', 'throwaway.email', 'maildrop.cc'
    ]);

    /**
     * Validates an email address using RFC 5322 standards
     *
     * @param email - The email address to validate
     * @param options - Optional validation configuration
     * @param options.strict - Use strict validation pattern (default: false)
     * @param options.allowDisposable - Allow disposable email addresses (default: true)
     * @param options.checkLength - Validate email length limits (default: true)
     * @returns True if the email is valid, false otherwise
     *
     * @example
     * ```typescript
     * EmailValidator.is_valid('user@example.com'); // true
     * EmailValidator.is_valid('invalid.email'); // false
     * EmailValidator.is_valid('user@tempmail.org', { allowDisposable: false }); // false
     * ```
     */
    public static is_valid(
        email: string,
        options: {
            strict?: boolean;
            allowDisposable?: boolean;
            checkLength?: boolean;
        } = {}
    ): boolean {
        try {
            this.validate_email(email, options);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Validates an email address and throws detailed error for invalid emails
     *
     * @param email - The email address to validate
     * @param options - Optional validation configuration
     * @param options.strict - Use strict validation pattern (default: false)
     * @param options.allowDisposable - Allow disposable email addresses (default: true)
     * @param options.checkLength - Validate email length limits (default: true)
     * @throws Error with specific reason if email is invalid
     *
     * @example
     * ```typescript
     * try {
     *   EmailValidator.validate_email('user@example.com');
     *   console.log('Email is valid');
     * } catch (error) {
     *   console.error('Invalid email:', error.message);
     * }
     * ```
     */
    public static validate_email(
        email: string,
        options: {
            strict?: boolean;
            allowDisposable?: boolean;
            checkLength?: boolean;
        } = {}
    ): void {
        const {
            strict = false,
            allowDisposable = true,
            checkLength = true
        } = options;

        // Check for null, undefined, or non-string input
        if (email == null) {
            throw new Error('Email cannot be null or undefined');
        }

        if (typeof email !== 'string') {
            throw new Error('Email must be a string');
        }

        // Trim whitespace and check for empty string
        const trimmedEmail = email.trim();
        if (trimmedEmail === '') {
            throw new Error('Email cannot be empty');
        }

        // Check length constraints
        if (checkLength && trimmedEmail.length > this.MAX_EMAIL_LENGTH) {
            throw new Error(`Email exceeds maximum length of ${this.MAX_EMAIL_LENGTH} characters`);
        }

        // Check for single @ symbol
        const atCount = (trimmedEmail.match(/@/g) || []).length;
        if (atCount !== 1) {
            throw new Error('Email must contain exactly one @ symbol');
        }

        // Split email into local and domain parts
        const [localPart, domainPart] = trimmedEmail.split('@');

        // Validate local part
        this.validate_local_part(localPart, checkLength);

        // Validate domain part
        this.validate_domain_part(domainPart, checkLength);

        // Apply pattern validation
        const pattern = strict ? this.STRICT_PATTERN : this.RFC_5322_PATTERN;
        if (!pattern.test(trimmedEmail)) {
            throw new Error(
                strict
                    ? 'Email format does not meet strict validation requirements'
                    : 'Email format is invalid according to RFC 5322 standards'
            );
        }

        // Check for disposable email domains
        if (!allowDisposable) {
            const domain = domainPart.toLowerCase();
            if (this.DISPOSABLE_DOMAINS.has(domain)) {
                throw new Error('Disposable email addresses are not allowed');
            }
        }
    }

    /**
     * Extracts and returns the domain part of an email address
     *
     * @param email - The email address to extract domain from
     * @returns The domain part of the email
     * @throws Error if email is invalid
     *
     * @example
     * ```typescript
     * EmailValidator.get_domain('user@example.com'); // 'example.com'
     * EmailValidator.get_domain('test@subdomain.example.org'); // 'subdomain.example.org'
     * ```
     */
    public static get_domain(email: string): string {
        this.validate_email(email, { checkLength: false });
        return email.trim().split('@')[1];
    }

    /**
     * Extracts and returns the local part of an email address
     *
     * @param email - The email address to extract local part from
     * @returns The local part of the email (before @)
     * @throws Error if email is invalid
     *
     * @example
     * ```typescript
     * EmailValidator.get_local_part('user@example.com'); // 'user'
     * EmailValidator.get_local_part('first.last@company.org'); // 'first.last'
     * ```
     */
    public static get_local_part(email: string): string {
        this.validate_email(email, { checkLength: false });
        return email.trim().split('@')[0];
    }

    /**
     * Normalizes an email address by trimming whitespace and converting to lowercase
     *
     * @param email - The email address to normalize
     * @returns Normalized email address
     * @throws Error if email is invalid
     *
     * @example
     * ```typescript
     * EmailValidator.normalize_email('  USER@Example.COM  '); // 'user@example.com'
     * EmailValidator.normalize_email('Test.Email@DOMAIN.org'); // 'test.email@domain.org'
     * ```
     */
    public static normalize_email(email: string): string {
        this.validate_email(email);
        return email.trim().toLowerCase();
    }

    /**
     * Checks if an email domain is a disposable/temporary email service
     *
     * @param email - The email address to check
     * @returns True if the domain is disposable, false otherwise
     * @throws Error if email is invalid
     *
     * @example
     * ```typescript
     * EmailValidator.is_disposable('user@tempmail.org'); // true
     * EmailValidator.is_disposable('user@gmail.com'); // false
     * ```
     */
    public static is_disposable(email: string): boolean {
        const domain = this.get_domain(email).toLowerCase();
        return this.DISPOSABLE_DOMAINS.has(domain);
    }

    /**
     * Validates the local part of an email address
     *
     * @private
     * @param localPart - The local part to validate
     * @param checkLength - Whether to check length constraints
     * @throws Error if local part is invalid
     */
    private static validate_local_part(localPart: string, checkLength: boolean): void {
        if (!localPart) {
            throw new Error('Email local part cannot be empty');
        }

        if (checkLength && localPart.length > this.MAX_LOCAL_PART_LENGTH) {
            throw new Error(`Email local part exceeds maximum length of ${this.MAX_LOCAL_PART_LENGTH} characters`);
        }

        // Check for consecutive dots
        if (localPart.includes('..')) {
            throw new Error('Email local part cannot contain consecutive dots');
        }

        // Check for dots at start or end
        if (localPart.startsWith('.') || localPart.endsWith('.')) {
            throw new Error('Email local part cannot start or end with a dot');
        }
    }

    /**
     * Validates the domain part of an email address
     *
     * @private
     * @param domainPart - The domain part to validate
     * @param checkLength - Whether to check length constraints
     * @throws Error if domain part is invalid
     */
    private static validate_domain_part(domainPart: string, checkLength: boolean): void {
        if (!domainPart) {
            throw new Error('Email domain part cannot be empty');
        }

        if (checkLength && domainPart.length > this.MAX_DOMAIN_PART_LENGTH) {
            throw new Error(`Email domain part exceeds maximum length of ${this.MAX_DOMAIN_PART_LENGTH} characters`);
        }

        // Check for at least one dot in domain
        if (!domainPart.includes('.')) {
            throw new Error('Email domain must contain at least one dot');
        }

        // Check for consecutive dots
        if (domainPart.includes('..')) {
            throw new Error('Email domain cannot contain consecutive dots');
        }

        // Check for dots at start or end
        if (domainPart.startsWith('.') || domainPart.endsWith('.')) {
            throw new Error('Email domain cannot start or end with a dot');
        }

        // Check for valid TLD (at least 2 characters after last dot)
        const tld = domainPart.split('.').pop();
        if (!tld || tld.length < 2) {
            throw new Error('Email domain must have a valid top-level domain (at least 2 characters)');
        }
    }
}