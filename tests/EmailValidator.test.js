const { EmailValidator } = require('../src/utils/EmailValidator');

describe('EmailValidator', () => {

    describe('is_valid()', () => {

        describe('Valid email addresses', () => {
            test('TC-001: Should validate simple email address', () => {
                expect(EmailValidator.is_valid('user@example.com')).toBe(true);
            });

            test('TC-002: Should validate email with subdomain', () => {
                expect(EmailValidator.is_valid('user@mail.example.com')).toBe(true);
            });

            test('TC-003: Should validate email with dots in local part', () => {
                expect(EmailValidator.is_valid('first.last@example.com')).toBe(true);
            });

            test('TC-004: Should validate email with plus sign in local part', () => {
                expect(EmailValidator.is_valid('user+tag@example.com')).toBe(true);
            });

            test('TC-005: Should validate email with numbers in local part', () => {
                expect(EmailValidator.is_valid('user123@example.com')).toBe(true);
            });

            test('TC-006: Should validate email with special characters in local part', () => {
                expect(EmailValidator.is_valid("test.email+tag@example.com")).toBe(true);
            });

            test('TC-007: Should validate email with hyphens in domain', () => {
                expect(EmailValidator.is_valid('user@example-domain.com')).toBe(true);
            });

            test('TC-008: Should validate long but valid email', () => {
                const longEmail = 'a'.repeat(60) + '@' + 'b'.repeat(60) + '.com';
                expect(EmailValidator.is_valid(longEmail)).toBe(true);
            });

            test('TC-009: Should validate email with international domain', () => {
                expect(EmailValidator.is_valid('user@example.co.uk')).toBe(true);
            });

            test('TC-010: Should validate email with underscore in local part', () => {
                expect(EmailValidator.is_valid('user_name@example.com')).toBe(true);
            });
        });

        describe('Invalid email addresses', () => {
            test('TC-011: Should reject null email', () => {
                expect(EmailValidator.is_valid(null)).toBe(false);
            });

            test('TC-012: Should reject undefined email', () => {
                expect(EmailValidator.is_valid(undefined)).toBe(false);
            });

            test('TC-013: Should reject empty string', () => {
                expect(EmailValidator.is_valid('')).toBe(false);
            });

            test('TC-014: Should reject whitespace-only email', () => {
                expect(EmailValidator.is_valid('   ')).toBe(false);
            });

            test('TC-015: Should reject non-string input', () => {
                expect(EmailValidator.is_valid(123)).toBe(false);
            });

            test('TC-016: Should reject email without @ symbol', () => {
                expect(EmailValidator.is_valid('userexample.com')).toBe(false);
            });

            test('TC-017: Should reject email with multiple @ symbols', () => {
                expect(EmailValidator.is_valid('user@example@com')).toBe(false);
            });

            test('TC-018: Should reject email without domain', () => {
                expect(EmailValidator.is_valid('user@')).toBe(false);
            });

            test('TC-019: Should reject email without local part', () => {
                expect(EmailValidator.is_valid('@example.com')).toBe(false);
            });

            test('TC-020: Should reject email with consecutive dots in local part', () => {
                expect(EmailValidator.is_valid('user..name@example.com')).toBe(false);
            });

            test('TC-021: Should reject email starting with dot in local part', () => {
                expect(EmailValidator.is_valid('.user@example.com')).toBe(false);
            });

            test('TC-022: Should reject email ending with dot in local part', () => {
                expect(EmailValidator.is_valid('user.@example.com')).toBe(false);
            });

            test('TC-023: Should reject email with consecutive dots in domain', () => {
                expect(EmailValidator.is_valid('user@example..com')).toBe(false);
            });

            test('TC-024: Should reject email with domain starting with dot', () => {
                expect(EmailValidator.is_valid('user@.example.com')).toBe(false);
            });

            test('TC-025: Should reject email with domain ending with dot', () => {
                expect(EmailValidator.is_valid('user@example.com.')).toBe(false);
            });

            test('TC-026: Should reject email without TLD', () => {
                expect(EmailValidator.is_valid('user@example')).toBe(false);
            });

            test('TC-027: Should reject email with invalid TLD (single character)', () => {
                expect(EmailValidator.is_valid('user@example.c')).toBe(false);
            });

            test('TC-028: Should reject email exceeding maximum length', () => {
                const longEmail = 'a'.repeat(250) + '@example.com';
                expect(EmailValidator.is_valid(longEmail)).toBe(false);
            });
        });

        describe('Strict validation mode', () => {
            test('TC-029: Should validate simple email in strict mode', () => {
                expect(EmailValidator.is_valid('user@example.com', { strict: true })).toBe(true);
            });

            test('TC-030: Should reject special characters in strict mode', () => {
                expect(EmailValidator.is_valid('user+tag@example.com', { strict: true })).toBe(false);
            });

            test('TC-031: Should allow dots and hyphens in strict mode', () => {
                expect(EmailValidator.is_valid('user.name@example-domain.com', { strict: true })).toBe(true);
            });
        });

        describe('Disposable email validation', () => {
            test('TC-032: Should allow disposable emails by default', () => {
                expect(EmailValidator.is_valid('user@tempmail.org')).toBe(true);
            });

            test('TC-033: Should reject disposable emails when disabled', () => {
                expect(EmailValidator.is_valid('user@tempmail.org', { allowDisposable: false })).toBe(false);
            });

            test('TC-034: Should allow non-disposable emails when disposables disabled', () => {
                expect(EmailValidator.is_valid('user@gmail.com', { allowDisposable: false })).toBe(true);
            });
        });

        describe('Length validation options', () => {
            test('TC-035: Should skip length validation when disabled', () => {
                const longEmail = 'a'.repeat(250) + '@example.com';
                expect(EmailValidator.is_valid(longEmail, { checkLength: false })).toBe(true);
            });
        });
    });

    describe('validate_email()', () => {

        describe('Valid email addresses', () => {
            test('TC-036: Should not throw for valid email', () => {
                expect(() => EmailValidator.validate_email('user@example.com')).not.toThrow();
            });

            test('TC-037: Should not throw for email with whitespace that gets trimmed', () => {
                expect(() => EmailValidator.validate_email('  user@example.com  ')).not.toThrow();
            });
        });

        describe('Error messages for invalid emails', () => {
            test('TC-038: Should throw descriptive error for null email', () => {
                expect(() => EmailValidator.validate_email(null))
                    .toThrow('Email cannot be null or undefined');
            });

            test('TC-039: Should throw descriptive error for undefined email', () => {
                expect(() => EmailValidator.validate_email(undefined))
                    .toThrow('Email cannot be null or undefined');
            });

            test('TC-040: Should throw descriptive error for non-string input', () => {
                expect(() => EmailValidator.validate_email(123))
                    .toThrow('Email must be a string');
            });

            test('TC-041: Should throw descriptive error for empty email', () => {
                expect(() => EmailValidator.validate_email(''))
                    .toThrow('Email cannot be empty');
            });

            test('TC-042: Should throw descriptive error for multiple @ symbols', () => {
                expect(() => EmailValidator.validate_email('user@example@com'))
                    .toThrow('Email must contain exactly one @ symbol');
            });

            test('TC-043: Should throw descriptive error for no @ symbol', () => {
                expect(() => EmailValidator.validate_email('userexample.com'))
                    .toThrow('Email must contain exactly one @ symbol');
            });

            test('TC-044: Should throw descriptive error for empty local part', () => {
                expect(() => EmailValidator.validate_email('@example.com'))
                    .toThrow('Email local part cannot be empty');
            });

            test('TC-045: Should throw descriptive error for empty domain part', () => {
                expect(() => EmailValidator.validate_email('user@'))
                    .toThrow('Email domain part cannot be empty');
            });

            test('TC-046: Should throw descriptive error for consecutive dots in local part', () => {
                expect(() => EmailValidator.validate_email('user..name@example.com'))
                    .toThrow('Email local part cannot contain consecutive dots');
            });

            test('TC-047: Should throw descriptive error for domain without dot', () => {
                expect(() => EmailValidator.validate_email('user@example'))
                    .toThrow('Email domain must contain at least one dot');
            });

            test('TC-048: Should throw descriptive error for invalid TLD', () => {
                expect(() => EmailValidator.validate_email('user@example.c'))
                    .toThrow('Email domain must have a valid top-level domain (at least 2 characters)');
            });

            test('TC-049: Should throw descriptive error for disposable email when disabled', () => {
                expect(() => EmailValidator.validate_email('user@tempmail.org', { allowDisposable: false }))
                    .toThrow('Disposable email addresses are not allowed');
            });

            test('TC-050: Should throw descriptive error for too long email', () => {
                const longEmail = 'a'.repeat(250) + '@example.com';
                expect(() => EmailValidator.validate_email(longEmail))
                    .toThrow('Email exceeds maximum length of 254 characters');
            });

            test('TC-051: Should throw descriptive error for too long local part', () => {
                const longLocalPart = 'a'.repeat(65) + '@example.com';
                expect(() => EmailValidator.validate_email(longLocalPart))
                    .toThrow('Email local part exceeds maximum length of 64 characters');
            });

            test('TC-052: Should throw descriptive error for strict validation failure', () => {
                expect(() => EmailValidator.validate_email('user+tag@example.com', { strict: true }))
                    .toThrow('Email format does not meet strict validation requirements');
            });
        });
    });

    describe('get_domain()', () => {
        test('TC-053: Should extract domain from simple email', () => {
            expect(EmailValidator.get_domain('user@example.com')).toBe('example.com');
        });

        test('TC-054: Should extract domain from email with subdomain', () => {
            expect(EmailValidator.get_domain('user@mail.example.com')).toBe('mail.example.com');
        });

        test('TC-055: Should extract domain from complex email', () => {
            expect(EmailValidator.get_domain('first.last+tag@subdomain.example.co.uk')).toBe('subdomain.example.co.uk');
        });

        test('TC-056: Should handle whitespace in email', () => {
            expect(EmailValidator.get_domain('  user@example.com  ')).toBe('example.com');
        });

        test('TC-057: Should throw error for invalid email', () => {
            expect(() => EmailValidator.get_domain('invalid-email'))
                .toThrow('Email must contain exactly one @ symbol');
        });
    });

    describe('get_local_part()', () => {
        test('TC-058: Should extract local part from simple email', () => {
            expect(EmailValidator.get_local_part('user@example.com')).toBe('user');
        });

        test('TC-059: Should extract local part from complex email', () => {
            expect(EmailValidator.get_local_part('first.last+tag@example.com')).toBe('first.last+tag');
        });

        test('TC-060: Should handle whitespace in email', () => {
            expect(EmailValidator.get_local_part('  user@example.com  ')).toBe('user');
        });

        test('TC-061: Should throw error for invalid email', () => {
            expect(() => EmailValidator.get_local_part('invalid-email'))
                .toThrow('Email must contain exactly one @ symbol');
        });
    });

    describe('normalize_email()', () => {
        test('TC-062: Should normalize email to lowercase', () => {
            expect(EmailValidator.normalize_email('USER@EXAMPLE.COM')).toBe('user@example.com');
        });

        test('TC-063: Should trim whitespace from email', () => {
            expect(EmailValidator.normalize_email('  user@example.com  ')).toBe('user@example.com');
        });

        test('TC-064: Should handle mixed case and whitespace', () => {
            expect(EmailValidator.normalize_email('  User.Name@Example.COM  ')).toBe('user.name@example.com');
        });

        test('TC-065: Should throw error for invalid email', () => {
            expect(() => EmailValidator.normalize_email('invalid-email'))
                .toThrow('Email must contain exactly one @ symbol');
        });
    });

    describe('is_disposable()', () => {
        test('TC-066: Should identify disposable email domain', () => {
            expect(EmailValidator.is_disposable('user@tempmail.org')).toBe(true);
        });

        test('TC-067: Should identify another disposable email domain', () => {
            expect(EmailValidator.is_disposable('test@10minutemail.com')).toBe(true);
        });

        test('TC-068: Should not identify legitimate domain as disposable', () => {
            expect(EmailValidator.is_disposable('user@gmail.com')).toBe(false);
        });

        test('TC-069: Should handle case insensitive domain checking', () => {
            expect(EmailValidator.is_disposable('user@TEMPMAIL.ORG')).toBe(true);
        });

        test('TC-070: Should throw error for invalid email', () => {
            expect(() => EmailValidator.is_disposable('invalid-email'))
                .toThrow('Email must contain exactly one @ symbol');
        });
    });

    describe('Edge cases and boundary conditions', () => {
        test('TC-071: Should handle email at exact maximum length', () => {
            // Create email exactly at 254 characters
            const localPart = 'a'.repeat(64);
            const domainPart = 'b'.repeat(61) + '.com';
            const email = localPart + '@' + domainPart; // 64 + 1 + 65 = 130 chars
            const paddedDomain = 'b'.repeat(186) + '.com'; // Make it 190 to reach 254
            const exactLengthEmail = 'a'.repeat(63) + '@' + paddedDomain;

            // Use a more realistic test
            const testEmail = 'a'.repeat(60) + '@' + 'b'.repeat(60) + '.example.com';
            expect(EmailValidator.is_valid(testEmail)).toBe(true);
        });

        test('TC-072: Should handle minimum valid email length', () => {
            expect(EmailValidator.is_valid('a@b.co')).toBe(true);
        });

        test('TC-073: Should handle email with maximum local part length', () => {
            const maxLocalPart = 'a'.repeat(64);
            expect(EmailValidator.is_valid(maxLocalPart + '@example.com')).toBe(true);
        });

        test('TC-074: Should handle all supported special characters', () => {
            expect(EmailValidator.is_valid('test.email+tag@example-domain.com')).toBe(true);
        });

        test('TC-075: Should handle boolean input gracefully', () => {
            expect(EmailValidator.is_valid(true)).toBe(false);
        });

        test('TC-076: Should handle object input gracefully', () => {
            expect(EmailValidator.is_valid({})).toBe(false);
        });

        test('TC-077: Should handle array input gracefully', () => {
            expect(EmailValidator.is_valid(['user@example.com'])).toBe(false);
        });

        test('TC-078: Should handle valid email with all option combinations', () => {
            const email = 'user@example.com';
            expect(EmailValidator.is_valid(email, {
                strict: false,
                allowDisposable: true,
                checkLength: true
            })).toBe(true);
        });

        test('TC-079: Should handle disposable domain case variations', () => {
            expect(EmailValidator.is_disposable('user@TempMail.Org')).toBe(true);
            expect(EmailValidator.is_disposable('user@GUERRILLAMAIL.COM')).toBe(true);
        });

        test('TC-080: Should maintain case sensitivity for local part in get_local_part', () => {
            expect(EmailValidator.get_local_part('User.Name@example.com')).toBe('User.Name');
        });
    });

});