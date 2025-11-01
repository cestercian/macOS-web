# Contributing to macOS Web Desktop

First off, thank you for considering contributing to macOS Web Desktop! It's people like you that make this project such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to support@macos-web.dev.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps which reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed after following the steps**
- **Explain which behavior you expected to see instead and why**
- **Include screenshots and animated GIFs** if possible
- **Include your browser version and operating system**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested enhancement**
- **Provide specific examples to demonstrate the steps**
- **Describe the current behavior** and **explain which behavior you expected to see instead**
- **Explain why this enhancement would be useful**

### Pull Requests

- Fill in the required template
- Do not include issue numbers in the PR title
- Include screenshots and animated GIFs in your pull request whenever possible
- Follow the JavaScript style guide
- Include thoughtfully-worded, well-structured tests
- Document new code
- End all files with a newline

## Development Process

### 1. Fork and Clone

```bash
# Fork the repo on GitHub, then:
git clone https://github.com/YOUR-USERNAME/macos-web-desktop.git
cd macos-web-desktop
```

### 2. Create a Branch

```bash
git checkout -b feature/my-new-feature
# or
git checkout -b fix/issue-123
```

### 3. Set Up Development Environment

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Make Your Changes

- Write clear, concise commit messages
- Add tests for new features
- Update documentation as needed
- Follow the existing code style

### 5. Test Your Changes

```bash
# Run all tests
npm test

# Run E2E tests
npm run test:e2e

# Run linting
npm run lint

# Check formatting
npm run format:check

# Run all checks
npm run validate
```

### 6. Commit Your Changes

```bash
# Stage your changes
git add .

# Commit with a descriptive message
git commit -m "feat: add new feature"
```

#### Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` A new feature
- `fix:` A bug fix
- `docs:` Documentation only changes
- `style:` Changes that do not affect the meaning of the code
- `refactor:` A code change that neither fixes a bug nor adds a feature
- `perf:` A code change that improves performance
- `test:` Adding missing tests or correcting existing tests
- `chore:` Changes to the build process or auxiliary tools

Examples:

```
feat: add dark mode toggle
fix: resolve calculator division by zero error
docs: update installation instructions
style: format code with prettier
refactor: extract window manager into separate class
perf: optimize window rendering
test: add unit tests for calculator
chore: update dependencies
```

### 7. Push to Your Fork

```bash
git push origin feature/my-new-feature
```

### 8. Create a Pull Request

- Go to the original repository
- Click "New Pull Request"
- Select your fork and branch
- Fill in the PR template
- Submit the pull request

## Style Guides

### JavaScript Style Guide

- Use ES6+ features
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused
- Avoid global variables
- Use const for variables that don't change
- Use let for variables that do change
- Never use var

```javascript
// Good
const getWindowTitle = appName => {
  return appName.charAt(0).toUpperCase() + appName.slice(1);
};

// Bad
var get_title = function (app) {
  return app.charAt(0).toUpperCase() + app.slice(1);
};
```

### CSS Style Guide

- Use kebab-case for class names
- Group related properties together
- Use CSS variables for colors and reusable values
- Mobile-first responsive design
- Use flexbox and grid for layouts
- Prefer relative units (rem, em, %) over absolute (px)

```css
/* Good */
.window-titlebar {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background: var(--titlebar-background);
}

/* Bad */
.windowTitleBar {
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
}
```

### HTML Style Guide

- Use semantic HTML5 elements
- Use ARIA attributes for accessibility
- Keep indentation consistent (2 spaces)
- Use double quotes for attributes
- Include alt text for images
- Use lowercase for element and attribute names

```html
<!-- Good -->
<button class="window-btn close-btn" aria-label="Close window" title="Close">Close</button>

<!-- Bad -->
<div onclick="closeWindow()" class="closeButton">Close</div>
```

## Testing

### Writing Tests

- Write tests for all new features
- Update existing tests when modifying features
- Aim for 80%+ code coverage
- Test edge cases and error conditions
- Use descriptive test names

```javascript
// Good
test('should handle division by zero gracefully', () => {
  const result = calculate(10, 0, '/');
  expect(result).toBe('Error');
});

// Bad
test('calculator test', () => {
  expect(calculate(10, 0, '/')).toBe('Error');
});
```

### Running Tests

```bash
# Unit tests
npm test

# Unit tests with coverage
npm test -- --coverage

# E2E tests
npm run test:e2e

# E2E tests with UI
npm run test:e2e:ui

# Watch mode for development
npm run test:watch
```

## Documentation

- Update the README.md if you change functionality
- Add JSDoc comments for functions and classes
- Update API documentation if you change interfaces
- Include code examples in documentation
- Keep documentation up to date with code changes

## Project Structure

```
macos-web-desktop/
├── index.html          # Main HTML file
├── styles.css          # All styles
├── script.js           # Main application logic
├── sw.js               # Service worker
├── manifest.json       # PWA manifest
├── __tests__/          # Unit tests
├── e2e/                # E2E tests
├── docs/               # Documentation
├── .github/            # GitHub configs
└── k8s/                # Kubernetes configs
```

## Getting Help

- 📧 Email: support@macos-web.dev
- 💬 Discord: [Join our community](https://discord.gg/macos-web)
- 📖 Documentation: [docs/](./docs/)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/macos-web-desktop/issues)

## Recognition

Contributors are recognized in:

- The README.md contributors section
- Release notes
- The project website

Thank you for contributing! 🎉
