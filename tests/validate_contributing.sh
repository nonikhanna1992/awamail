#!/bin/bash

# Test script for CONTRIBUTING.md validation
# This script provides immediate validation without requiring additional dependencies
# Usage: ./tests/validate_contributing.sh

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test counters
TESTS_RUN=0
TESTS_PASSED=0
TESTS_FAILED=0

# Get script directory and project root
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
CONTRIBUTING_FILE="$PROJECT_ROOT/CONTRIBUTING.md"

# Helper functions
log_test() {
    echo -e "${BLUE}[TEST]${NC} $1"
    TESTS_RUN=$((TESTS_RUN + 1))
}

log_pass() {
    echo -e "${GREEN}[PASS]${NC} $1"
    TESTS_PASSED=$((TESTS_PASSED + 1))
}

log_fail() {
    echo -e "${RED}[FAIL]${NC} $1"
    TESTS_FAILED=$((TESTS_FAILED + 1))
}

log_info() {
    echo -e "${YELLOW}[INFO]${NC} $1"
}

# Test functions
test_file_existence() {
    log_test "TC-001: Checking if CONTRIBUTING.md exists and is readable"

    if [[ ! -f "$CONTRIBUTING_FILE" ]]; then
        log_fail "CONTRIBUTING.md file does not exist at $CONTRIBUTING_FILE"
        return 1
    fi

    if [[ ! -r "$CONTRIBUTING_FILE" ]]; then
        log_fail "CONTRIBUTING.md file is not readable"
        return 1
    fi

    if [[ ! -s "$CONTRIBUTING_FILE" ]]; then
        log_fail "CONTRIBUTING.md file is empty"
        return 1
    fi

    log_pass "CONTRIBUTING.md exists and is readable"
    return 0
}

test_main_heading() {
    log_test "TC-002: Checking main heading"

    local first_line
    first_line=$(head -n 1 "$CONTRIBUTING_FILE" | grep -v '^$' | head -n 1)

    if [[ "$first_line" != "# Contributing to task-039" ]]; then
        log_fail "Main heading should be '# Contributing to task-039', got: '$first_line'"
        return 1
    fi

    log_pass "Main heading is correct"
    return 0
}

test_required_sections() {
    log_test "TC-002: Checking for required sections"

    local sections=(
        "Contributing to task-039"
        "Table of Contents"
        "Code of Conduct"
        "Getting Started"
        "How to Contribute"
        "Development Setup"
        "Pull Request Process"
        "Coding Standards"
        "Commit Message Guidelines"
        "Issue Reporting"
        "Questions and Support"
    )

    local missing_sections=()

    for section in "${sections[@]}"; do
        if ! grep -q "^#\{1,3\}\s*$section\s*$" "$CONTRIBUTING_FILE"; then
            missing_sections+=("$section")
        fi
    done

    if [[ ${#missing_sections[@]} -gt 0 ]]; then
        log_fail "Missing sections: ${missing_sections[*]}"
        return 1
    fi

    log_pass "All required sections are present"
    return 0
}

test_table_of_contents() {
    log_test "TC-002: Checking Table of Contents structure"

    if ! grep -q "^## Table of Contents$" "$CONTRIBUTING_FILE"; then
        log_fail "Table of Contents section not found"
        return 1
    fi

    # Check for expected ToC links
    local toc_links=(
        "\[Code of Conduct\](#code-of-conduct)"
        "\[Getting Started\](#getting-started)"
        "\[How to Contribute\](#how-to-contribute)"
        "\[Development Setup\](#development-setup)"
        "\[Pull Request Process\](#pull-request-process)"
        "\[Coding Standards\](#coding-standards)"
        "\[Commit Message Guidelines\](#commit-message-guidelines)"
        "\[Issue Reporting\](#issue-reporting)"
        "\[Questions and Support\](#questions-and-support)"
    )

    local missing_links=()

    for link in "${toc_links[@]}"; do
        if ! grep -q "$link" "$CONTRIBUTING_FILE"; then
            missing_links+=("$link")
        fi
    done

    if [[ ${#missing_links[@]} -gt 0 ]]; then
        log_fail "Missing ToC links: ${missing_links[*]}"
        return 1
    fi

    log_pass "Table of Contents structure is correct"
    return 0
}

test_markdown_syntax() {
    log_test "TC-003: Checking markdown syntax"

    # Check for code blocks
    if ! grep -q '```bash' "$CONTRIBUTING_FILE"; then
        log_fail "No bash code blocks found"
        return 1
    fi

    # Check for proper code block closure
    local bash_blocks_open bash_blocks_close
    bash_blocks_open=$(grep -c '```bash' "$CONTRIBUTING_FILE")
    bash_blocks_close=$(grep -c '```' "$CONTRIBUTING_FILE")

    # Each ```bash should have a closing ```
    if [[ $bash_blocks_close -lt $((bash_blocks_open * 2)) ]]; then
        log_fail "Mismatched code block markers"
        return 1
    fi

    # Check for proper list formatting
    if ! grep -q '^- ' "$CONTRIBUTING_FILE"; then
        log_fail "No unordered lists found"
        return 1
    fi

    if ! grep -q '^[0-9]\+\. ' "$CONTRIBUTING_FILE"; then
        log_fail "No numbered lists found"
        return 1
    fi

    log_pass "Markdown syntax appears valid"
    return 0
}

test_internal_links() {
    log_test "TC-004: Checking internal link navigation"

    # Extract anchor links from ToC and verify corresponding headers exist
    local anchors
    anchors=$(grep -o '\(#[a-z-][a-z-]*\)' "$CONTRIBUTING_FILE" | sort -u)

    for anchor in $anchors; do
        # Skip empty anchors
        if [[ -z "$anchor" || "$anchor" == "#" ]]; then
            continue
        fi

        local header_name
        header_name=$(echo "$anchor" | sed 's/#//' | sed 's/-/ /g' | sed 's/\b\w/\U&/g')

        # Handle specific case conversions for headers that don't follow simple title case
        case "$header_name" in
            "Code Of Conduct") header_name="Code of Conduct" ;;
            "How To Contribute") header_name="How to Contribute" ;;
            "Questions And Support") header_name="Questions and Support" ;;
        esac

        # Skip empty header names
        if [[ -z "$header_name" ]]; then
            continue
        fi

        if ! grep -q "^##\s*$header_name\s*$" "$CONTRIBUTING_FILE" && \
           ! grep -q "^###\s*$header_name\s*$" "$CONTRIBUTING_FILE"; then
            log_fail "Anchor $anchor does not resolve to header '$header_name'"
            return 1
        fi
    done

    log_pass "All internal links resolve correctly"
    return 0
}

test_git_commands() {
    log_test "TC-005: Checking git command examples"

    local expected_commands=(
        "git clone.*task-039\.git"
        "git remote add upstream"
        "git checkout -b"
        "git push origin"
    )

    local missing_commands=()

    for cmd_pattern in "${expected_commands[@]}"; do
        if ! grep -q "$cmd_pattern" "$CONTRIBUTING_FILE"; then
            missing_commands+=("$cmd_pattern")
        fi
    done

    if [[ ${#missing_commands[@]} -gt 0 ]]; then
        log_fail "Missing git commands: ${missing_commands[*]}"
        return 1
    fi

    log_pass "All expected git commands are present"
    return 0
}

test_commit_message_guidelines() {
    log_test "Checking commit message guidelines structure"

    if ! grep -q "### Format" "$CONTRIBUTING_FILE"; then
        log_fail "Commit message format section not found"
        return 1
    fi

    if ! grep -q "<type>(<scope>): <subject>" "$CONTRIBUTING_FILE"; then
        log_fail "Commit message template not found"
        return 1
    fi

    local commit_types=("feat" "fix" "docs" "style" "refactor" "test" "chore")
    for type in "${commit_types[@]}"; do
        if ! grep -q "^- \`$type\`:" "$CONTRIBUTING_FILE"; then
            log_fail "Commit type '$type' not documented"
            return 1
        fi
    done

    log_pass "Commit message guidelines are complete"
    return 0
}

test_issue_templates() {
    log_test "Checking issue reporting templates"

    local bug_report_elements=(
        "Description" "Steps to Reproduce" "Expected Behavior"
        "Actual Behavior" "Environment" "Screenshots"
    )

    for element in "${bug_report_elements[@]}"; do
        if ! grep -q "\*\*$element\*\*" "$CONTRIBUTING_FILE"; then
            log_fail "Bug report template missing '$element'"
            return 1
        fi
    done

    local feature_elements=(
        "Use Case" "Acceptance Criteria" "Alternatives"
    )

    for element in "${feature_elements[@]}"; do
        if ! grep -q "\*\*$element\*\*" "$CONTRIBUTING_FILE"; then
            log_fail "Feature request template missing '$element'"
            return 1
        fi
    done

    log_pass "Issue reporting templates are complete"
    return 0
}

test_content_quality() {
    log_test "Checking content quality and completeness"

    # Check for code of conduct principles
    local conduct_principles=(
        "Be welcoming to newcomers"
        "Be respectful of differing viewpoints"
        "Focus on what is best for the community"
        "Show empathy towards other community members"
    )

    for principle in "${conduct_principles[@]}"; do
        if ! grep -q "$principle" "$CONTRIBUTING_FILE"; then
            log_fail "Code of conduct missing principle: '$principle'"
            return 1
        fi
    done

    # Check for contribution types
    local contribution_types=("Bug Reports" "Feature Requests" "Code Contributions" "Documentation" "Testing")
    for type in "${contribution_types[@]}"; do
        if ! grep -q "\*\*$type\*\*" "$CONTRIBUTING_FILE"; then
            log_fail "Contribution type '$type' not documented"
            return 1
        fi
    done

    # Check for recognition section
    if ! grep -q "## Recognition" "$CONTRIBUTING_FILE"; then
        log_fail "Recognition section not found"
        return 1
    fi

    if ! grep -q "Contributors will be recognized" "$CONTRIBUTING_FILE"; then
        log_fail "Contributor recognition not mentioned"
        return 1
    fi

    log_pass "Content quality checks passed"
    return 0
}

test_project_integration() {
    log_test "Checking project integration"

    # Check file location
    if [[ ! -f "$PROJECT_ROOT/CONTRIBUTING.md" ]]; then
        log_fail "CONTRIBUTING.md not in project root"
        return 1
    fi

    # Check project name consistency
    local project_refs
    project_refs=$(grep -c "task-039" "$CONTRIBUTING_FILE")
    if [[ $project_refs -lt 3 ]]; then
        log_fail "Project name 'task-039' should appear at least 3 times"
        return 1
    fi

    # Check for GitHub integration mentions
    if ! grep -q "GitHub" "$CONTRIBUTING_FILE"; then
        log_fail "Should mention GitHub for project hosting"
        return 1
    fi

    # If in git repo, check if file is tracked
    if [[ -d "$PROJECT_ROOT/.git" ]]; then
        if command -v git >/dev/null 2>&1; then
            cd "$PROJECT_ROOT"
            if ! git ls-files | grep -q "CONTRIBUTING.md"; then
                log_fail "CONTRIBUTING.md not tracked in git repository"
                return 1
            fi
        fi
    fi

    log_pass "Project integration checks passed"
    return 0
}

# Main test execution
main() {
    echo "============================================"
    echo "CONTRIBUTING.md Test Validation Suite"
    echo "============================================"
    echo

    log_info "Testing file: $CONTRIBUTING_FILE"
    log_info "Project root: $PROJECT_ROOT"
    echo

    # Run all tests
    test_file_existence || true
    test_main_heading || true
    test_required_sections || true
    test_table_of_contents || true
    test_markdown_syntax || true
    test_internal_links || true
    test_git_commands || true
    test_commit_message_guidelines || true
    test_issue_templates || true
    test_content_quality || true
    test_project_integration || true

    echo
    echo "============================================"
    echo "Test Results Summary"
    echo "============================================"
    echo -e "Tests run: ${BLUE}$TESTS_RUN${NC}"
    echo -e "Tests passed: ${GREEN}$TESTS_PASSED${NC}"
    echo -e "Tests failed: ${RED}$TESTS_FAILED${NC}"

    if [[ $TESTS_FAILED -eq 0 ]]; then
        echo -e "\n${GREEN}✓ All tests passed! CONTRIBUTING.md is valid.${NC}"
        exit 0
    else
        echo -e "\n${RED}✗ Some tests failed. Please review and fix the issues.${NC}"
        exit 1
    fi
}

# Run main function
main "$@"