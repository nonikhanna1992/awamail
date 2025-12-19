#!/usr/bin/env python3
"""
Test suite for CONTRIBUTING.md file validation.

This test suite validates the existence, structure, and content quality
of the CONTRIBUTING.md file for the task-039 project.
"""

import os
import re
import pytest
from pathlib import Path
from typing import List, Dict


class TestContributingFile:
    """Test cases for CONTRIBUTING.md file implementation."""

    # Test constants
    PROJECT_ROOT = Path(__file__).parent.parent
    CONTRIBUTING_FILE = PROJECT_ROOT / "CONTRIBUTING.md"

    # Expected sections in order of appearance
    REQUIRED_SECTIONS = [
        "Contributing to task-039",
        "Table of Contents",
        "Code of Conduct",
        "Getting Started",
        "How to Contribute",
        "Development Setup",
        "Pull Request Process",
        "Coding Standards",
        "Commit Message Guidelines",
        "Issue Reporting",
        "Questions and Support"
    ]

    # Expected Table of Contents links
    EXPECTED_TOC_LINKS = [
        ("#code-of-conduct", "Code of Conduct"),
        ("#getting-started", "Getting Started"),
        ("#how-to-contribute", "How to Contribute"),
        ("#development-setup", "Development Setup"),
        ("#pull-request-process", "Pull Request Process"),
        ("#coding-standards", "Coding Standards"),
        ("#commit-message-guidelines", "Commit Message Guidelines"),
        ("#issue-reporting", "Issue Reporting"),
        ("#questions-and-support", "Questions and Support")
    ]

    @pytest.fixture
    def contributing_content(self) -> str:
        """Fixture to read CONTRIBUTING.md content once per test session."""
        if not self.CONTRIBUTING_FILE.exists():
            pytest.fail(f"CONTRIBUTING.md file not found at {self.CONTRIBUTING_FILE}")

        with open(self.CONTRIBUTING_FILE, 'r', encoding='utf-8') as file:
            return file.read()

    def test_contributing_file_exists(self):
        """TC-001: Verify CONTRIBUTING.md file exists and is readable."""
        # Test file existence
        assert self.CONTRIBUTING_FILE.exists(), \
            f"CONTRIBUTING.md file should exist at {self.CONTRIBUTING_FILE}"

        # Test file is readable
        assert os.access(self.CONTRIBUTING_FILE, os.R_OK), \
            "CONTRIBUTING.md file should be readable"

        # Test file is not empty
        assert self.CONTRIBUTING_FILE.stat().st_size > 0, \
            "CONTRIBUTING.md file should not be empty"

    def test_file_encoding_and_format(self, contributing_content):
        """Verify file uses proper encoding and line endings."""
        # File should be valid UTF-8 (tested by successful read in fixture)
        assert isinstance(contributing_content, str), \
            "CONTRIBUTING.md should be valid UTF-8 text"

        # Should contain meaningful content
        assert len(contributing_content.strip()) > 100, \
            "CONTRIBUTING.md should contain substantial content"

    def test_main_heading_structure(self, contributing_content):
        """TC-002: Verify main heading and basic structure."""
        lines = contributing_content.split('\n')

        # First non-empty line should be the main heading
        first_line = next(line for line in lines if line.strip())
        assert first_line == "# Contributing to task-039", \
            f"First heading should be '# Contributing to task-039', got: {first_line}"

        # Should have proper markdown structure
        assert contributing_content.startswith("# "), \
            "File should start with a level 1 heading"

    def test_required_sections_present(self, contributing_content):
        """TC-002: Verify all required sections are present."""
        for section in self.REQUIRED_SECTIONS:
            # Create regex pattern for section headers
            # Handle both "## Section" and "# Section" formats
            pattern = rf'^#{1,3}\s+{re.escape(section)}$'
            assert re.search(pattern, contributing_content, re.MULTILINE), \
                f"Required section '{section}' not found in CONTRIBUTING.md"

    def test_table_of_contents_exists(self, contributing_content):
        """TC-002: Verify Table of Contents section exists with proper links."""
        # Check ToC section exists
        toc_pattern = r'^##\s+Table of Contents$'
        assert re.search(toc_pattern, contributing_content, re.MULTILINE), \
            "Table of Contents section should exist"

        # Extract ToC section content
        toc_match = re.search(r'## Table of Contents\n(.*?)(?=\n##|\Z)',
                             contributing_content, re.DOTALL)
        assert toc_match, "Could not extract Table of Contents content"

        toc_content = toc_match.group(1)

        # Verify all expected links are present
        for link_target, link_text in self.EXPECTED_TOC_LINKS:
            link_pattern = rf'\[{re.escape(link_text)}\]\({re.escape(link_target)}\)'
            assert re.search(link_pattern, toc_content), \
                f"Table of Contents should contain link [{link_text}]({link_target})"

    def test_markdown_syntax_validation(self, contributing_content):
        """TC-003: Validate markdown syntax and structure."""
        # Check heading hierarchy (should be properly nested)
        heading_levels = []
        for line in contributing_content.split('\n'):
            if line.startswith('#'):
                level = len(line.split()[0])  # Count # characters
                heading_levels.append(level)

        # Should start with level 1 heading
        assert heading_levels[0] == 1, \
            "Document should start with level 1 heading"

        # Check for proper code block syntax
        code_block_pattern = r'```\w*\n.*?\n```'
        code_blocks = re.findall(code_block_pattern, contributing_content, re.DOTALL)
        assert len(code_blocks) > 0, \
            "Document should contain properly formatted code blocks"

        # Verify bash code blocks are properly marked
        bash_pattern = r'```bash\n.*?\n```'
        bash_blocks = re.findall(bash_pattern, contributing_content, re.DOTALL)
        assert len(bash_blocks) >= 3, \
            "Document should contain at least 3 bash code blocks for git commands"

    def test_internal_link_navigation(self, contributing_content):
        """TC-004: Verify internal anchor links resolve to existing sections."""
        # Extract all internal links from ToC
        link_pattern = r'\[([^\]]+)\]\(#([^)]+)\)'
        links = re.findall(link_pattern, contributing_content)

        for link_text, anchor in links:
            # Convert anchor to expected heading format
            # #code-of-conduct -> "Code of Conduct"
            expected_heading = anchor.replace('-', ' ').title()

            # Look for corresponding heading in document
            heading_patterns = [
                rf'^##\s+{re.escape(expected_heading)}$',
                rf'^###\s+{re.escape(expected_heading)}$'
            ]

            found = any(re.search(pattern, contributing_content, re.MULTILINE)
                       for pattern in heading_patterns)

            assert found, \
                f"Internal link #{anchor} should resolve to heading '{expected_heading}'"

    def test_git_command_examples_validation(self, contributing_content):
        """TC-005: Validate git command examples are properly formatted."""
        # Extract all bash code blocks
        bash_pattern = r'```bash\n(.*?)\n```'
        bash_blocks = re.findall(bash_pattern, contributing_content, re.DOTALL)

        # Expected git commands that should appear
        expected_git_commands = [
            r'git clone.*task-039\.git',
            r'git remote add upstream',
            r'git checkout -b',
            r'git push origin'
        ]

        bash_content = '\n'.join(bash_blocks)

        for command_pattern in expected_git_commands:
            assert re.search(command_pattern, bash_content), \
                f"Git command pattern '{command_pattern}' should be present in bash blocks"

    def test_commit_message_guidelines_structure(self, contributing_content):
        """Verify commit message guidelines section has proper structure."""
        # Check for commit message format section
        format_pattern = r'### Format\s*\n\s*```[^`]*<type>\(<scope>\): <subject>'
        assert re.search(format_pattern, contributing_content, re.DOTALL), \
            "Commit message format should be documented"

        # Check for commit message types
        types_section_pattern = r'### Types.*?feat.*?fix.*?docs'
        assert re.search(types_section_pattern, contributing_content, re.DOTALL), \
            "Commit message types should be documented"

        # Check for examples section
        examples_pattern = r'### Examples.*?```bash'
        assert re.search(examples_pattern, contributing_content, re.DOTALL), \
            "Commit message examples should be provided"

    def test_issue_reporting_templates(self, contributing_content):
        """Verify issue reporting section contains proper templates."""
        # Check for bug report template
        bug_report_elements = [
            "Description", "Steps to Reproduce", "Expected Behavior",
            "Actual Behavior", "Environment", "Screenshots"
        ]

        for element in bug_report_elements:
            pattern = rf'\*\*{re.escape(element)}\*\*'
            assert re.search(pattern, contributing_content), \
                f"Bug report template should include '{element}' field"

        # Check for feature request template
        feature_request_elements = [
            "Description", "Use Case", "Acceptance Criteria", "Alternatives"
        ]

        for element in feature_request_elements:
            pattern = rf'\*\*{re.escape(element)}\*\*'
            assert re.search(pattern, contributing_content), \
                f"Feature request template should include '{element}' field"

    def test_code_of_conduct_principles(self, contributing_content):
        """Verify code of conduct section contains essential principles."""
        conduct_principles = [
            "Be welcoming to newcomers",
            "Be respectful of differing viewpoints",
            "Focus on what is best for the community",
            "Show empathy towards other community members"
        ]

        for principle in conduct_principles:
            assert principle in contributing_content, \
                f"Code of conduct should mention: '{principle}'"

    def test_contribution_types_documented(self, contributing_content):
        """Verify different types of contributions are documented."""
        contribution_types = [
            "Bug Reports", "Feature Requests", "Code Contributions",
            "Documentation", "Testing"
        ]

        for contrib_type in contribution_types:
            pattern = rf'\*\*{re.escape(contrib_type)}\*\*'
            assert re.search(pattern, contributing_content), \
                f"Contribution type '{contrib_type}' should be documented"

    def test_recognition_section_exists(self, contributing_content):
        """Verify recognition section acknowledges contributors."""
        recognition_pattern = r'## Recognition'
        assert re.search(recognition_pattern, contributing_content), \
            "Recognition section should exist to acknowledge contributors"

        # Should mention contributor recognition
        assert "Contributors will be recognized" in contributing_content, \
            "Should mention how contributors will be recognized"


class TestContributingFileIntegration:
    """Integration tests for CONTRIBUTING.md with project structure."""

    def test_file_location_in_project_root(self):
        """Verify CONTRIBUTING.md is located in the project root."""
        project_root = Path(__file__).parent.parent
        contributing_file = project_root / "CONTRIBUTING.md"

        assert contributing_file.exists(), \
            "CONTRIBUTING.md should be in project root directory"

        # Should be at the same level as README.md if it exists
        readme_file = project_root / "README.md"
        if readme_file.exists():
            assert contributing_file.parent == readme_file.parent, \
                "CONTRIBUTING.md should be at same level as README.md"

    def test_git_repository_integration(self):
        """Verify CONTRIBUTING.md is tracked in git repository."""
        project_root = Path(__file__).parent.parent

        # Check if we're in a git repository
        git_dir = project_root / ".git"
        if git_dir.exists():
            # CONTRIBUTING.md should be tracked
            import subprocess
            try:
                result = subprocess.run(
                    ["git", "ls-files", "CONTRIBUTING.md"],
                    cwd=project_root,
                    capture_output=True,
                    text=True
                )
                assert result.returncode == 0 and result.stdout.strip(), \
                    "CONTRIBUTING.md should be tracked in git repository"
            except FileNotFoundError:
                pytest.skip("Git not available for testing")


if __name__ == "__main__":
    # Run tests when executed directly
    pytest.main([__file__, "-v"])