# CLAUDE.md - AI Assistant Guide for bargen

**Last Updated**: 2026-01-15
**Repository**: orapeasant/bargen
**Status**: Initial repository setup

## Overview

This document provides comprehensive guidance for AI assistants (like Claude) working on the bargen project. It covers codebase structure, development workflows, conventions, and best practices.

---

## Table of Contents

1. [Repository Status](#repository-status)
2. [Project Overview](#project-overview)
3. [Codebase Structure](#codebase-structure)
4. [Development Workflow](#development-workflow)
5. [Git Conventions](#git-conventions)
6. [Coding Standards](#coding-standards)
7. [Testing Guidelines](#testing-guidelines)
8. [Documentation Standards](#documentation-standards)
9. [AI Assistant Guidelines](#ai-assistant-guidelines)
10. [Common Tasks](#common-tasks)

---

## Repository Status

**Current State**: Empty repository (initialized)
**Main Branch**: Not yet created
**Active Branch**: `claude/add-claude-documentation-q1KAO`

This is a newly initialized repository. The initial task is to establish project structure and conventions.

---

## Project Overview

### Purpose
*To be defined - repository name suggests "bargen" may be a bar chart generator or similar tool*

### Tech Stack
*To be determined based on project requirements*

### Key Features
*To be documented as features are implemented*

---

## Codebase Structure

### Current Structure
```
bargen/
├── .git/
└── CLAUDE.md (this file)
```

### Recommended Structure
*This section should be updated as the project structure is established. Common patterns:*

```
bargen/
├── src/              # Source code
├── tests/            # Test files
├── docs/             # Documentation
├── examples/         # Usage examples
├── .github/          # GitHub workflows and templates
├── README.md         # Project readme
├── LICENSE           # License file
├── .gitignore        # Git ignore rules
└── CLAUDE.md         # This file
```

### Key Directories
*Update this section as directories are created:*
- **src/**: Main application source code
- **tests/**: Unit tests, integration tests, and test fixtures
- **docs/**: Additional documentation beyond README
- **examples/**: Example usage and sample files

---

## Development Workflow

### Branch Strategy

**Branch Naming Convention**:
- Feature branches: `claude/<descriptive-name>-<session-id>`
- Main/default branch: TBD (typically `main` or `master`)

**Important**: All Claude branches MUST:
- Start with `claude/`
- End with a matching session ID
- Example: `claude/add-authentication-abc123`

### Development Process

1. **Start on Feature Branch**
   - Always work on designated Claude branches
   - Never push directly to main branch without permission

2. **Make Changes**
   - Follow coding standards (see below)
   - Write tests for new functionality
   - Update documentation as needed

3. **Commit Changes**
   - Use clear, descriptive commit messages
   - Follow commit message conventions (see below)
   - Commit related changes together

4. **Push Changes**
   - Use `git push -u origin <branch-name>`
   - Retry with exponential backoff on network errors (2s, 4s, 8s, 16s)
   - Maximum 4 retry attempts

5. **Create Pull Request**
   - Include summary of changes
   - Reference any related issues
   - Add test plan

---

## Git Conventions

### Commit Messages

Format:
```
<type>: <short summary>

<optional detailed description>

<optional footer>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `style`: Code style changes (formatting, etc.)

**Examples**:
```
feat: add bar chart generation functionality

Implements basic bar chart generation with customizable colors,
labels, and dimensions.

docs: update README with installation instructions

fix: resolve issue with negative values in bar charts
```

### Branch Management

**Creating Branches**:
```bash
git checkout -b claude/feature-name-sessionid
```

**Pushing to Remote**:
```bash
git push -u origin claude/feature-name-sessionid
```

**Fetching Updates**:
```bash
git fetch origin <branch-name>
```

### Pull Request Guidelines

**PR Title**: Clear, descriptive summary of changes

**PR Body Template**:
```markdown
## Summary
- Bullet point summary of changes
- Key modifications made
- Features added or bugs fixed

## Test Plan
- [ ] Manual testing performed
- [ ] Unit tests added/updated
- [ ] Integration tests passed
- [ ] Documentation updated

## Related Issues
Fixes #<issue-number>
```

---

## Coding Standards

### General Principles

1. **Simplicity First**
   - Avoid over-engineering
   - Only add what's necessary
   - Keep solutions focused and simple

2. **Security Awareness**
   - Prevent command injection
   - Avoid XSS vulnerabilities
   - Sanitize user input
   - Follow OWASP top 10 guidelines

3. **Code Quality**
   - Write self-documenting code
   - Add comments only where logic isn't self-evident
   - Use meaningful variable and function names
   - Follow language-specific conventions

### Language-Specific Guidelines

*This section should be updated based on the chosen tech stack*

**Example for Python**:
- Follow PEP 8 style guide
- Use type hints
- Write docstrings for public functions/classes
- Use virtual environments

**Example for JavaScript/TypeScript**:
- Use ES6+ features
- Follow ESLint configuration
- Use TypeScript for type safety
- Write JSDoc comments for public APIs

**Example for Go**:
- Follow effective Go guidelines
- Run `gofmt` on all code
- Use `golint` and `go vet`
- Write package documentation

---

## Testing Guidelines

### Test Structure

*Update based on testing framework chosen*

**Test Organization**:
- Unit tests: Test individual functions/methods
- Integration tests: Test component interactions
- End-to-end tests: Test full user workflows

### Writing Tests

**Good Test Characteristics**:
- Clear test names describing what is tested
- Arrange-Act-Assert pattern
- Test one thing per test
- Include edge cases and error conditions

**Example Test Structure**:
```
describe/test("feature/function name", () => {
  it("should handle specific case", () => {
    // Arrange - set up test conditions
    // Act - execute the code being tested
    // Assert - verify the results
  })
})
```

### Running Tests

*Update with actual test commands once framework is chosen*

```bash
# Example commands
npm test              # Run all tests
npm run test:unit     # Run unit tests
npm run test:integration  # Run integration tests
npm run test:coverage     # Generate coverage report
```

---

## Documentation Standards

### Code Documentation

**When to Add Comments**:
- Complex algorithms or business logic
- Non-obvious technical decisions
- Workarounds for known issues
- Public API documentation

**When NOT to Add Comments**:
- Self-evident code
- Restating what the code does
- Commented-out code (delete instead)

### README.md Requirements

The README should include:
1. Project title and description
2. Installation instructions
3. Usage examples
4. Configuration options
5. Contributing guidelines
6. License information

### Updating This Document

**When to Update CLAUDE.md**:
- Project structure changes
- New conventions are established
- Development workflow changes
- New tools or frameworks are added
- Best practices are identified

**How to Update**:
1. Make changes directly in this file
2. Update "Last Updated" date at top
3. Commit with message: `docs: update CLAUDE.md`
4. Keep changes organized by section

---

## AI Assistant Guidelines

### Before Starting Work

1. **Read this entire document**
2. **Understand the current project state**
3. **Check for existing code patterns to follow**
4. **Ask questions if requirements are unclear**

### During Development

1. **Use TodoWrite Tool**
   - Create todos for multi-step tasks
   - Mark tasks in_progress when starting
   - Complete tasks immediately when done
   - Keep only one task in_progress at a time

2. **Read Before Writing**
   - Always read existing files before modifying
   - Understand context before making changes
   - Follow existing patterns and conventions

3. **Avoid Over-Engineering**
   - Don't add unrequested features
   - Keep changes minimal and focused
   - Don't refactor unrelated code
   - Trust internal code and framework guarantees

4. **Handle Errors Appropriately**
   - Only add error handling at system boundaries
   - Don't validate scenarios that can't happen
   - Fix security issues immediately

5. **Parallel Operations**
   - Use parallel tool calls when operations are independent
   - Use sequential calls when there are dependencies
   - Never use placeholders in tool parameters

### Code Review Checklist

Before committing, verify:
- [ ] Code follows project conventions
- [ ] No security vulnerabilities introduced
- [ ] Tests pass (when applicable)
- [ ] Documentation updated (if needed)
- [ ] No unnecessary changes or refactoring
- [ ] Commit message is clear and descriptive
- [ ] Changes address the requested task

### Communication

**Do**:
- Be concise and clear
- Use markdown formatting
- Reference specific files with `file:line` format
- Explain technical decisions when relevant

**Don't**:
- Use emojis (unless requested)
- Be overly verbose
- Include unnecessary praise or validation
- Make time estimates

---

## Common Tasks

### Starting a New Feature

```bash
# 1. Create feature branch
git checkout -b claude/feature-name-sessionid

# 2. Implement changes
# - Follow coding standards
# - Write tests
# - Update documentation

# 3. Commit changes
git add .
git commit -m "feat: descriptive message"

# 4. Push to remote
git push -u origin claude/feature-name-sessionid
```

### Fixing a Bug

```bash
# 1. Create bug fix branch
git checkout -b claude/fix-bug-description-sessionid

# 2. Identify and fix issue
# - Write test that reproduces bug
# - Fix the issue
# - Verify test passes

# 3. Commit fix
git add .
git commit -m "fix: description of bug fixed"

# 4. Push changes
git push -u origin claude/fix-bug-description-sessionid
```

### Adding Tests

```bash
# 1. Identify what needs testing
# 2. Write test cases
# 3. Run tests to verify they pass
# 4. Commit with message: "test: add tests for <feature>"
```

### Updating Documentation

```bash
# 1. Update relevant documentation files
# 2. Ensure accuracy and clarity
# 3. Commit with message: "docs: update <file> with <changes>"
```

---

## Project-Specific Notes

*This section should be updated with project-specific information, quirks, gotchas, and important context*

### Known Issues
*Document any known issues or limitations*

### Dependencies
*List key dependencies and their purposes*

### Environment Setup
*Document environment variables, configuration files, etc.*

### Deployment
*Document deployment process once established*

---

## Resources

### Documentation Links
*Add links to relevant documentation as project develops*

### Related Projects
*Link to related or similar projects*

### Tools and Utilities
*Document tools used in development*

---

## Version History

- **2026-01-15**: Initial CLAUDE.md creation for empty repository
- *Future updates will be logged here*

---

## Contact and Support

**Repository Owner**: orapeasant
**Project**: bargen
**Issue Tracking**: Use GitHub Issues for bug reports and feature requests

---

**Remember**: This document is a living guide. Keep it updated as the project evolves. Good documentation helps everyone work more effectively.
