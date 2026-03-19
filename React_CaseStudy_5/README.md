# NewsFleet – Real-Time Newsroom Dashboard

## 📋 Case Study Overview

NewsFleet is a real-time newsroom dashboard built with React and TypeScript, demonstrating best practices for testing, debugging, code quality, and professional UI design in modern React applications.

### Features
- ✅ Article approval workflow
- ✅ Real-time comment system
- ✅ Type-safe components with TypeScript
- ✅ Comprehensive test coverage
- ✅ Automated linting and formatting
- ✅ Debug-ready development environment
- 🎨 **Professional CSS styling with newsroom aesthetic**
- 📱 **Fully responsive design**
- ♿ **Accessibility features included**
- 🌓 **Dark mode support**

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or 20.x
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Check formatting
npm run format

# Fix formatting issues
npm run format:fix
```

## 🎨 Styling & Design

### Professional CSS Implementation

The dashboard features a complete, production-ready CSS design system with:

**Design System Features:**
- 📐 CSS variables for theming
- 🎨 Professional newsroom color palette (primary blue, success green, neutral grays)
- 🎭 Smooth animations and transitions
- 📱 Fully responsive layout (mobile, tablet, desktop)
- ♿ WCAG accessibility compliance
- 🌓 Automatic dark mode support
- ⚡ Hardware-accelerated animations

**Component Styling:**
- `.article-card` - Professional article cards with hover effects
- `.approval-badge` - Animated approval indicators
- `.comment-box` - Interactive comment input with focus states
- `.newsfleet-dashboard` - Complete dashboard layout

**See [CSS-STYLE-GUIDE.md](CSS-STYLE-GUIDE.md) for complete documentation.**

### Quick Start with Styling

```tsx
import './rc5.css';

// Styled components work automatically
<ArticleCard title="News Title" author="Author" onApprove={handleApprove} />
```

### Demo Application

Run the full demo app to see the styled dashboard:

```tsx
import App from './App';
// Displays complete dashboard with styled components
```

## 🧪 Testing Strategy

### Test Types

1. **Unit Tests** - Testing individual components and hooks
   - `ArticleCard` component tests
   - `useApproval` hook tests
   - `CommentBox` component tests

2. **Integration Tests** - Testing component interactions
   - `ArticleApproval` workflow tests

3. **Edge Case Tests** - Testing boundary conditions
   - Empty inputs
   - Whitespace-only inputs
   - Special characters
   - Long inputs

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage report
npm run test:coverage

# Run in watch mode for development
npm run test:watch
```

### Coverage Thresholds

The project maintains the following coverage thresholds:
- Branches: 80%
- Functions: 80%
- Lines: 80%
- Statements: 80%

## 🔍 Debugging

### VSCode Debugging

Two debug configurations are available:

1. **Debug Current Test File** - Debug the currently open test file
2. **Debug All Tests** - Debug all tests in the project

To use:
1. Open a test file in VSCode
2. Press F5 or go to Run and Debug
3. Select the appropriate configuration
4. Set breakpoints and debug

### React Developer Tools

Install the React Developer Tools browser extension to:
- Inspect component state and props
- Track component re-renders
- Profile performance

## 📝 Code Quality

### Linting

ESLint is configured with:
- TypeScript support
- React best practices
- React Hooks rules
- Custom rules:
  - `no-console` - Only allow `console.warn` and `console.error`
  - `react/prop-types` - Disabled (using TypeScript instead)

### Formatting

Prettier is configured for consistent code formatting:
- 2-space indentation
- Semicolons required
- Double quotes
- 80 character line width

### Pre-commit Workflow

Before committing code:
1. Run `npm run lint:fix` to fix linting issues
2. Run `npm run format:fix` to format code
3. Run `npm test` to ensure all tests pass
4. Review coverage report

## 🔄 CI/CD Integration

The project includes a GitHub Actions workflow (`.github/workflows/ci.yml`) that:
- Runs on push and pull requests
- Tests against Node.js 18.x and 20.x
- Executes linting checks
- Runs all tests with coverage
- Uploads coverage reports
- Fails the build if tests or linting fail

## 📁 Project Structure

```
Case Study 5/
├── .github/
│   └── workflows/
│       └── ci.yml          # CI/CD pipeline configuration
├── .vscode/
│   ├── launch.json         # Debug configurations
│   └── settings.json       # VSCode settings
├── __mocks__/
│   └── styleMock.js        # CSS mock for Jest
├── rc5.tsx                 # Main component file (styled)
├── rc5.css                 # Complete CSS styling system
├── rc5.test.tsx           # Comprehensive test suite
├── App.tsx                 # Demo application
├── index.tsx               # Application entry point
├── index.html              # HTML template
├── jest.config.js         # Jest configuration
├── jest.setup.ts          # Jest setup file
├── jest-dom.d.ts          # Jest DOM type definitions
├── tsconfig.json          # TypeScript configuration
├── .eslintrc.js           # ESLint configuration
├── .eslintignore          # ESLint ignore
├── .prettierrc            # Prettier configuration
├── .gitignore             # Git ignore
├── package.json           # Project dependencies and scripts
├── README.md              # This file
├── CSS-STYLE-GUIDE.md     # Complete CSS documentation
└── CHECKLIST.md           # Implementation checklist
```
│   ├── launch.json         # Debug configurations
│   └── settings.json       # VSCode settings
├── rc5.tsx                 # Main component file
├── rc5.test.tsx           # Comprehensive test suite
├── jest.config.js         # Jest configuration
├── jest.setup.ts          # Jest setup file
├── jest-dom.d.ts          # Jest DOM type definitions
├── tsconfig.json          # TypeScript configuration
├── .eslintrc.js           # ESLint configuration
├── .prettierrc            # Prettier configuration
└── package.json           # Project dependencies and scripts
```

## 🎯 Best Practices Implemented

### Testing
✅ Write tests for every component and hook  
✅ Test edge cases and boundary conditions  
✅ Use descriptive test names with `describe` blocks  
✅ Mock external dependencies  
✅ Maintain high test coverage (>80%)  

### Code Quality
✅ Run linter and formatter on every commit  
✅ Fix all linting errors before merging  
✅ Use consistent code style  
✅ Review coverage reports regularly  
✅ No `console.log` in production code  

### Debugging
✅ Use VSCode debugger for TypeScript  
✅ Set breakpoints in components and tests  
✅ Use React DevTools for component inspection  
✅ Debug failing tests before fixing code  

### CI/CD
✅ Integrate tests into CI pipeline  
✅ Fail builds on test failures  
✅ Fail builds on linting errors  
✅ Track coverage over time  
✅ Test on multiple Node.js versions  

## 🐛 Common Issues & Solutions

### Issue: Tests fail with "toBeInTheDocument is not a function"
**Solution**: Make sure `@testing-library/jest-dom` is imported in the test file

### Issue: ESLint errors about console.log
**Solution**: Remove console.log statements or use console.warn/console.error instead

### Issue: Coverage thresholds not met
**Solution**: Write additional tests for uncovered code paths

### Issue: TypeScript errors in test files
**Solution**: Check that `jest-dom.d.ts` is included in the project

## 📚 Learning Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React DevTools](https://react.dev/learn/react-developer-tools)

## 🎓 Challenge Completed

This project successfully implements the NewsFleet case study with:
- ✅ Complete test suite with edge cases
- ✅ Hook testing with `renderHook`
- ✅ Integration testing of component workflows
- ✅ CommentBox component with validation
- ✅ ESLint rule forbidding `console.log`
- ✅ Comprehensive debugging setup
- ✅ CI/CD pipeline integration

## 📄 License

This is an educational project created for the NPTEL React course.
