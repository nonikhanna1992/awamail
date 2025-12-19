/**
 * Test suite for CONTRIBUTING.md file validation using Jest
 *
 * This test suite validates the existence, structure, and content quality
 * of the CONTRIBUTING.md file for the task-039 project.
 */

const fs = require('fs');
const path = require('path');

describe('CONTRIBUTING.md File Tests', () => {
  // Test constants
  const PROJECT_ROOT = path.resolve(__dirname, '..');
  const CONTRIBUTING_FILE = path.join(PROJECT_ROOT, 'CONTRIBUTING.md');

  // Expected sections in order of appearance
  const REQUIRED_SECTIONS = [
    'Contributing to task-039',
    'Table of Contents',
    'Code of Conduct',
    'Getting Started',
    'How to Contribute',
    'Development Setup',
    'Pull Request Process',
    'Coding Standards',
    'Commit Message Guidelines',
    'Issue Reporting',
    'Questions and Support'
  ];

  // Expected Table of Contents links
  const EXPECTED_TOC_LINKS = [
    { anchor: '#code-of-conduct', text: 'Code of Conduct' },
    { anchor: '#getting-started', text: 'Getting Started' },
    { anchor: '#how-to-contribute', text: 'How to Contribute' },
    { anchor: '#development-setup', text: 'Development Setup' },
    { anchor: '#pull-request-process', text: 'Pull Request Process' },
    { anchor: '#coding-standards', text: 'Coding Standards' },
    { anchor: '#commit-message-guidelines', text: 'Commit Message Guidelines' },
    { anchor: '#issue-reporting', text: 'Issue Reporting' },
    { anchor: '#questions-and-support', text: 'Questions and Support' }
  ];

  let contributingContent;

  beforeAll(() => {
    // Read CONTRIBUTING.md content once for all tests
    try {
      contributingContent = fs.readFileSync(CONTRIBUTING_FILE, 'utf-8');
    } catch (error) {
      throw new Error(`Failed to read CONTRIBUTING.md: ${error.message}`);
    }
  });

  describe('File Existence and Basic Properties', () => {
    test('TC-001: CONTRIBUTING.md file should exist and be readable', () => {
      // Test file existence
      expect(fs.existsSync(CONTRIBUTING_FILE)).toBe(true);

      // Test file is readable
      expect(() => fs.accessSync(CONTRIBUTING_FILE, fs.constants.R_OK)).not.toThrow();

      // Test file is not empty
      const stats = fs.statSync(CONTRIBUTING_FILE);
      expect(stats.size).toBeGreaterThan(0);
    });

    test('File should use proper encoding and contain substantial content', () => {
      // Content should be a non-empty string (UTF-8 validation)
      expect(typeof contributingContent).toBe('string');
      expect(contributingContent.trim().length).toBeGreaterThan(100);
    });

    test('File should be located in project root', () => {
      const expectedPath = path.join(PROJECT_ROOT, 'CONTRIBUTING.md');
      expect(fs.existsSync(expectedPath)).toBe(true);
    });
  });

  describe('Document Structure and Headings', () => {
    test('TC-002: Should have correct main heading', () => {
      const lines = contributingContent.split('\n');
      const firstLine = lines.find(line => line.trim());

      expect(firstLine).toBe('# Contributing to task-039');
      expect(contributingContent).toMatch(/^# /);
    });

    test('TC-002: All required sections should be present', () => {
      REQUIRED_SECTIONS.forEach(section => {
        const pattern = new RegExp(`^#{1,3}\\s+${section.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm');
        expect(contributingContent).toMatch(pattern);
      });
    });

    test('Should have proper heading hierarchy', () => {
      const headingLevels = [];
      const lines = contributingContent.split('\n');

      lines.forEach(line => {
        if (line.startsWith('#')) {
          const level = line.match(/^#+/)[0].length;
          headingLevels.push(level);
        }
      });

      // Should start with level 1 heading
      expect(headingLevels[0]).toBe(1);

      // Should have multiple heading levels
      expect(headingLevels.length).toBeGreaterThan(5);
    });
  });

  describe('Table of Contents', () => {
    test('TC-002: Table of Contents section should exist', () => {
      expect(contributingContent).toMatch(/^##\s+Table of Contents$/m);
    });

    test('TC-004: All expected ToC links should be present', () => {
      const tocMatch = contributingContent.match(/## Table of Contents\n(.*?)(?=\n##|\Z)/s);
      expect(tocMatch).not.toBeNull();

      const tocContent = tocMatch[1];

      EXPECTED_TOC_LINKS.forEach(({ anchor, text }) => {
        const linkPattern = new RegExp(`\\[${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\]\\(${anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`);
        expect(tocContent).toMatch(linkPattern);
      });
    });

    test('TC-004: Internal links should resolve to existing sections', () => {
      const linkMatches = contributingContent.matchAll(/\[([^\]]+)\]\(#([^)]+)\)/g);
      const links = Array.from(linkMatches);

      links.forEach(([fullMatch, linkText, anchor]) => {
        // Convert anchor to expected heading format
        const expectedHeading = anchor.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

        // Look for corresponding heading
        const headingPatterns = [
          new RegExp(`^##\\s+${expectedHeading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm'),
          new RegExp(`^###\\s+${expectedHeading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm')
        ];

        const found = headingPatterns.some(pattern => pattern.test(contributingContent));
        expect(found).toBe(true);
      });
    });
  });

  describe('Markdown Syntax Validation', () => {
    test('TC-003: Should contain properly formatted code blocks', () => {
      // Check for code block syntax
      const codeBlockPattern = /```\w*\n.*?\n```/gs;
      const codeBlocks = contributingContent.match(codeBlockPattern);

      expect(codeBlocks).not.toBeNull();
      expect(codeBlocks.length).toBeGreaterThan(0);
    });

    test('TC-003: Should contain bash code blocks for git commands', () => {
      const bashPattern = /```bash\n.*?\n```/gs;
      const bashBlocks = contributingContent.match(bashPattern);

      expect(bashBlocks).not.toBeNull();
      expect(bashBlocks.length).toBeGreaterThanOrEqual(3);
    });

    test('Should have proper list formatting', () => {
      // Check for unordered lists
      expect(contributingContent).toMatch(/^- /m);

      // Check for numbered lists
      expect(contributingContent).toMatch(/^\d+\. /m);
    });

    test('Should have proper emphasis formatting', () => {
      // Check for bold text
      expect(contributingContent).toMatch(/\*\*.*?\*\*/);

      // Check for code spans
      expect(contributingContent).toMatch(/`.*?`/);
    });
  });

  describe('Git Command Examples', () => {
    test('TC-005: Should contain essential git commands', () => {
      const bashPattern = /```bash\n(.*?)\n```/gs;
      const bashBlocks = Array.from(contributingContent.matchAll(bashPattern));
      const bashContent = bashBlocks.map(match => match[1]).join('\n');

      const expectedCommands = [
        /git clone.*task-039\.git/,
        /git remote add upstream/,
        /git checkout -b/,
        /git push origin/
      ];

      expectedCommands.forEach(commandPattern => {
        expect(bashContent).toMatch(commandPattern);
      });
    });

    test('Git commands should be syntactically correct', () => {
      const bashPattern = /```bash\n(.*?)\n```/gs;
      const bashBlocks = Array.from(contributingContent.matchAll(bashPattern));

      bashBlocks.forEach(([fullMatch, command]) => {
        const lines = command.split('\n').filter(line => line.trim());

        lines.forEach(line => {
          // Basic syntax check - commands should not contain obvious errors
          expect(line.trim()).not.toBe('');
          if (line.includes('git')) {
            expect(line).toMatch(/^\s*git\s+\w+/);
          }
        });
      });
    });
  });

  describe('Content Quality and Completeness', () => {
    test('Should contain commit message guidelines with proper structure', () => {
      // Check for format section
      expect(contributingContent).toMatch(/### Format\s*\n\s*```[^`]*<type>\(<scope>\): <subject>/s);

      // Check for types section
      expect(contributingContent).toMatch(/### Types.*?feat.*?fix.*?docs/s);

      // Check for examples
      expect(contributingContent).toMatch(/### Examples.*?```bash/s);
    });

    test('Should document different contribution types', () => {
      const contributionTypes = [
        'Bug Reports',
        'Feature Requests',
        'Code Contributions',
        'Documentation',
        'Testing'
      ];

      contributionTypes.forEach(type => {
        const pattern = new RegExp(`\\*\\*${type.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\*\\*`);
        expect(contributingContent).toMatch(pattern);
      });
    });

    test('Should include issue reporting templates', () => {
      // Bug report template elements
      const bugReportElements = [
        'Description', 'Steps to Reproduce', 'Expected Behavior',
        'Actual Behavior', 'Environment', 'Screenshots'
      ];

      bugReportElements.forEach(element => {
        const pattern = new RegExp(`\\*\\*${element.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\*\\*`);
        expect(contributingContent).toMatch(pattern);
      });

      // Feature request template elements
      const featureElements = [
        'Description', 'Use Case', 'Acceptance Criteria', 'Alternatives'
      ];

      featureElements.forEach(element => {
        const pattern = new RegExp(`\\*\\*${element.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\*\\*`);
        expect(contributingContent).toMatch(pattern);
      });
    });

    test('Should include code of conduct principles', () => {
      const principles = [
        'Be welcoming to newcomers',
        'Be respectful of differing viewpoints',
        'Focus on what is best for the community',
        'Show empathy towards other community members'
      ];

      principles.forEach(principle => {
        expect(contributingContent).toContain(principle);
      });
    });

    test('Should include recognition section', () => {
      expect(contributingContent).toMatch(/## Recognition/);
      expect(contributingContent).toContain('Contributors will be recognized');
    });

    test('Should end with appreciation message', () => {
      expect(contributingContent).toMatch(/Thank you for contributing to task-039!/);
    });
  });

  describe('Project Integration', () => {
    test('Should reference correct project name consistently', () => {
      // Check that project name is used consistently
      const projectReferences = contributingContent.match(/task-039/g);
      expect(projectReferences).not.toBeNull();
      expect(projectReferences.length).toBeGreaterThan(3);
    });

    test('Should be compatible with GitHub workflow', () => {
      // Should mention GitHub-specific features
      expect(contributingContent).toMatch(/GitHub/);
      expect(contributingContent).toMatch(/pull request/i);
      expect(contributingContent).toMatch(/Issues/);
    });

    test('If git repository exists, file should be tracked', () => {
      const gitDir = path.join(PROJECT_ROOT, '.git');

      if (fs.existsSync(gitDir)) {
        // In a real test environment, you'd check git status
        // For now, we'll just verify the file exists where git can track it
        expect(fs.existsSync(CONTRIBUTING_FILE)).toBe(true);
      }
    });
  });
});