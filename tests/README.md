# Test Suite for CONTRIBUTING.md Implementation

This directory contains comprehensive test scripts for validating the CONTRIBUTING.md file feature implementation in the task-039 project.

## Overview

The test suite validates that the CONTRIBUTING.md file:
- Exists and is properly formatted
- Contains all required sections and content
- Has correct markdown syntax and structure
- Includes proper internal link navigation
- Provides comprehensive contribution guidelines
- Integrates correctly with the project structure

## Test Files

### 1. `test_contributing_md.py` - Python/pytest Test Suite

**Framework**: pytest
**Language**: Python 3.7+

Comprehensive unit and integration tests using pytest framework.

**Features**:
- Detailed test cases covering all aspects of CONTRIBUTING.md
- Proper test fixtures and setup/teardown
- Clear assertion messages and error reporting
- Support for test categorization (unit, integration)
- Parametrized tests for better coverage

**Usage**:
```bash
# Install pytest if not available
pip install pytest

# Run all tests
pytest tests/test_contributing_md.py -v

# Run specific test class
pytest tests/test_contributing_md.py::TestContributingFile -v

# Run with coverage (if coverage installed)
pytest tests/test_contributing_md.py --cov=. --cov-report=html
```

**Test Categories**:
- **TestContributingFile**: Main content and structure validation
- **TestContributingFileIntegration**: Project integration tests

### 2. `contributing.test.js` - JavaScript/Jest Test Suite

**Framework**: Jest
**Language**: JavaScript (Node.js)

Jest-based test suite for JavaScript/Node.js projects.

**Features**:
- Modern JavaScript testing patterns
- Async/await support
- Detailed describe/test blocks organization
- Comprehensive assertion coverage
- GitHub integration validation

**Setup** (if adopting JavaScript stack):
```bash
# Install Jest
npm install --save-dev jest

# Add to package.json scripts
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}

# Run tests
npm test tests/contributing.test.js
```

**Test Organization**:
- **File Existence and Basic Properties**: Basic validation tests
- **Document Structure and Headings**: Structural validation
- **Table of Contents**: ToC and navigation tests
- **Markdown Syntax Validation**: Syntax and formatting tests
- **Content Quality and Completeness**: Content validation
- **Project Integration**: Integration and consistency tests

### 3. `validate_contributing.sh` - Shell Script Validator

**Framework**: Bash shell script
**Language**: Shell/Bash

Immediate validation script that requires no additional dependencies.

**Features**:
- Zero external dependencies
- Colored output for better readability
- Detailed test reporting
- Portable across Unix-like systems
- Can be integrated into CI/CD pipelines

**Usage**:
```bash
# Make executable (already done)
chmod +x tests/validate_contributing.sh

# Run validation
./tests/validate_contributing.sh

# Run as part of git hooks or CI
tests/validate_contributing.sh && echo "CONTRIBUTING.md is valid"
```

**Output Example**:
```
============================================
CONTRIBUTING.md Test Validation Suite
============================================

[INFO] Testing file: /workspaces/task-039/CONTRIBUTING.md
[INFO] Project root: /workspaces/task-039

[TEST] TC-001: Checking if CONTRIBUTING.md exists and is readable
[PASS] CONTRIBUTING.md exists and is readable
[TEST] TC-002: Checking main heading
[PASS] Main heading is correct
...
[TEST] Checking project integration
[PASS] Project integration checks passed

============================================
Test Results Summary
============================================
Tests run: 11
Tests passed: 11
Tests failed: 0

✓ All tests passed! CONTRIBUTING.md is valid.
```

## Test Cases Covered

### Core Test Cases (Mapped to Original Requirements)

| Test ID | Description | Coverage |
|---------|-------------|----------|
| **TC-001** | File Creation and Basic Existence | ✅ All implementations |
| **TC-002** | File Content Structure Validation | ✅ All implementations |
| **TC-003** | Markdown Syntax Validation | ✅ All implementations |
| **TC-004** | Internal Link Navigation | ✅ All implementations |
| **TC-005** | Git Command Examples Validation | ✅ All implementations |

### Additional Test Coverage

- **Content Quality Tests**: Verify completeness of all sections
- **Template Validation**: Bug report and feature request templates
- **Code of Conduct**: Principle validation
- **Commit Guidelines**: Format and type validation
- **Project Integration**: Git tracking and GitHub compatibility
- **Encoding and Format**: UTF-8 and proper line endings
- **Recognition Section**: Contributor acknowledgment

## Running Tests

### Quick Validation
For immediate feedback without additional setup:
```bash
./tests/validate_contributing.sh
```

### Full Test Suite (Future)
When the project establishes a technology stack:

**Python Project**:
```bash
pip install pytest
pytest tests/test_contributing_md.py -v
```

**JavaScript Project**:
```bash
npm install --save-dev jest
npm test tests/contributing.test.js
```

### CI/CD Integration

All test scripts can be integrated into continuous integration:

**GitHub Actions Example**:
```yaml
name: Validate Documentation
on: [push, pull_request]
jobs:
  validate-docs:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Validate CONTRIBUTING.md
        run: ./tests/validate_contributing.sh
```

## Test Maintenance

### When to Update Tests

1. **CONTRIBUTING.md Changes**: Update tests when content structure changes
2. **New Sections Added**: Add corresponding test cases
3. **Link Changes**: Update internal link validation
4. **Project Evolution**: Adapt tests as project technology stack evolves

### Adding New Tests

Follow these patterns when adding tests:

**Python/pytest**:
```python
def test_new_feature_validation(self, contributing_content):
    """Test description following docstring convention."""
    # Arrange
    expected_pattern = r'pattern_to_match'

    # Act & Assert
    assert re.search(expected_pattern, contributing_content), \
        "Clear error message explaining what should be present"
```

**JavaScript/Jest**:
```javascript
test('should validate new feature', () => {
  // Arrange
  const expectedPattern = /pattern_to_match/;

  // Act & Assert
  expect(contributingContent).toMatch(expectedPattern);
});
```

**Shell Script**:
```bash
test_new_feature() {
    log_test "Description of what is being tested"

    if ! grep -q "expected_content" "$CONTRIBUTING_FILE"; then
        log_fail "Clear failure message"
        return 1
    fi

    log_pass "Success message"
    return 0
}
```

## Best Practices

1. **Test Independence**: Each test should be independent and not rely on other tests
2. **Clear Naming**: Test names should clearly describe what is being validated
3. **Meaningful Assertions**: Error messages should explain what was expected
4. **Comprehensive Coverage**: Test both positive and negative scenarios
5. **Performance**: Keep tests fast for frequent execution
6. **Maintenance**: Update tests when requirements change

## Future Enhancements

As the project evolves, consider adding:

1. **Linting Integration**: Markdown linters (markdownlint, remark)
2. **Link Validation**: External link checking (markdown-link-check)
3. **Accessibility**: Check for accessibility guidelines in documentation
4. **Internationalization**: Support for multiple language versions
5. **Performance**: Large file handling and performance tests

## Dependencies

### Current
- **Shell Script**: No dependencies (bash/standard Unix tools)
- **Python**: pytest (for Python test suite)
- **JavaScript**: jest (for JavaScript test suite)

### Optional
- **Coverage Tools**: pytest-cov, jest coverage
- **Linting**: markdownlint, remark-cli
- **Link Checking**: markdown-link-check

## Conclusion

This test suite provides comprehensive validation for the CONTRIBUTING.md file implementation, ensuring that contribution guidelines are complete, accurate, and properly formatted. The multiple implementation approaches (Python, JavaScript, Shell) accommodate different project technology stacks and provide immediate validation capabilities.