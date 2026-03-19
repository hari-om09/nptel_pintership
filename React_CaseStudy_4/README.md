# TaskFlow - State Management with Context & Zustand

## Case Study 4: State Management with TypeScript

A complete demonstration of modern React state management patterns using Context API and Zustand, with full TypeScript support.

## 🎯 Features

- **Context API** for global theme management (light/dark mode)
- **Zustand** for business state (tasks, user profile, notifications)
- **TypeScript** for complete type safety
- **Selective subscriptions** for optimal performance
- **Async actions** with native Zustand support
- **Domain-separated stores** for maintainability
- **Responsive design** with modern CSS

## 📁 Project Structure

```
Case Study 4/
├── rc4.tsx          # Main React component with all logic
├── rc4.css          # Professional styling with theme support
├── index.html       # HTML entry point
├── package.json     # Dependencies
└── README.md        # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Dependencies installed:
# - react
# - react-dom
# - zustand
# - @types/react
# - @types/react-dom
```

### Running the Application

This project requires a build tool like Vite, Webpack, or Create React App.

#### Option 1: Using Vite (Recommended)

```bash
# Create Vite project (if not already set up)
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install
npm install zustand

# Run development server
npm run dev
```

#### Option 2: Using Create React App

```bash
npx create-react-app . --template typescript
npm install zustand
npm start
```

## 📚 Learning Objectives

This case study demonstrates:

1. **When to use Context vs Zustand**
   - Context: Global, rarely-changing state (theme, auth)
   - Zustand: Business state with frequent updates (tasks, notifications)

2. **Type-Safe State Management**
   - Full TypeScript interfaces
   - Type-safe selectors and actions
   - Error prevention at compile time

3. **Performance Optimization**
   - Selective subscriptions
   - Fine-grained re-renders
   - Memoized selectors

4. **Best Practices**
   - Domain-separated stores
   - Immutable state updates
   - Custom hooks for Context
   - Clear error messages

## 🔧 Architecture

### Context Provider (Theme)
```typescript
- ThemeContext: Global theme state
- ThemeProvider: Wraps entire app
- useTheme(): Custom hook with error handling
```

### Zustand Stores

#### User Store
- User profile management
- Login/logout functionality
- Type: `User { id, name, email }`

#### Task Store
- CRUD operations for tasks
- Async task fetching (demo)
- Type: `Task { id, title, completed }`

#### Notification Store
- Create notifications
- Mark as read
- Clear all notifications
- Type: `Notification { id, message, type, read }`

## 🎨 Features Demonstrated

### ✅ Context API
- [x] Type-safe context creation
- [x] Custom hook with error handling
- [x] Provider pattern
- [x] Theme switching

### ✅ Zustand
- [x] Multiple domain-specific stores
- [x] Selective subscriptions
- [x] Async actions
- [x] Immutable updates
- [x] TypeScript integration

### ✅ UI/UX
- [x] Light/Dark theme
- [x] Responsive design
- [x] Loading states
- [x] Empty states
- [x] Notification badges
- [x] Color-coded messages

## 📖 Code Highlights

### Selective Subscriptions
```typescript
// Only re-renders when tasks change
const tasks = useTaskStore(state => state.tasks);

// Only re-renders when unread notifications change
const unread = useNotificationStore(
  state => state.notifications.filter(n => !n.read)
);
```

### Immutable Updates
```typescript
// Spread operator for immutable state
addTask: (title: string) =>
  set(state => ({
    tasks: [...state.tasks, newTask]
  }))
```

### Async Actions
```typescript
// Native async support in Zustand
fetchTasks: async () => {
  set({ loading: true });
  const data = await api.getTasks();
  set({ tasks: data, loading: false });
}
```

## 🎓 Best Practices Checklist

- ✓ Context for global, rarely-changing settings
- ✓ Zustand for business/domain state
- ✓ TypeScript interfaces for all state
- ✓ Selective subscriptions for performance
- ✓ Domain-separated stores
- ✓ Immutable state updates
- ✓ Custom hooks for Context
- ✓ Clear error handling

## 🔗 Resources

- [React Context API](https://react.dev/learn/passing-data-deeply-with-context)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📝 Notes

This implementation follows the NPTEL React Case Study curriculum, demonstrating production-ready patterns for state management in modern React applications.

## 🤝 Contributing

This is an educational project. Feel free to fork and experiment with different state management patterns!

## 📄 License

Educational use only - NPTEL Course Material
