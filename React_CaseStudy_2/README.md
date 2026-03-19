# 🏦 Secure Banking Dashboard

A modern, Firebase-inspired React + TypeScript banking dashboard with beautiful UI/UX.

## ✨ Features

- **Modern Firebase-inspired Design** - Clean, professional interface
- **Type-Safe** - Full TypeScript support with strict typing
- **Responsive** - Works beautifully on all devices
- **Currency Support** - Handle transactions in USD and EUR
- **Real-time Balance** - Instant balance calculations
- **Beautiful Animations** - Smooth transitions and hover effects

## 🎨 Design Highlights

- **Color Scheme**: Google's Material Design palette
- **Typography**: Roboto font family
- **Components**: Card-based layout with proper elevation
- **Interactions**: Smooth hover effects and transitions
- **Accessibility**: Focus states and keyboard navigation

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# For development with a bundler (recommended: Vite or Webpack)
# You'll need to set up a bundler to run this React application
```

### Running with Vite (Recommended)

1. Install Vite:
```bash
npm install --save-dev vite @vitejs/plugin-react
```

2. Create `vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

3. Update package.json scripts:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

4. Run the development server:
```bash
npm run dev
```

## 📁 Project Structure

```
.
├── index.html          # HTML entry point
├── index.tsx           # React entry point
├── rc2.tsx            # Main banking dashboard component
├── styles.css         # Firebase-inspired styles
├── package.json       # Dependencies
├── tsconfig.json      # TypeScript configuration
└── README.md          # This file
```

## 🎯 Components

### BankingDashboard (Main Component)
- Manages application state with useReducer
- Handles currency selection
- Calculates and displays balance
- Coordinates child components

### TransactionForm (Class Component)
- Form for adding new transactions
- Type-safe state management
- Input validation

### TransactionList (Functional Component)
- Displays transaction history
- Clickable transaction items
- Empty state handling

## 💅 Styling

The application uses a Firebase-inspired design system:

- **Primary Color**: #1a73e8 (Google Blue)
- **Background**: Gradient purple/blue
- **Cards**: White with subtle shadows
- **Typography**: Roboto font family
- **Spacing**: Consistent 8px grid system

## 🔧 TypeScript Features

- Strict type checking
- Interface-based prop definitions
- Union types for currencies
- Readonly arrays for immutability
- Type-safe reducers

## 📱 Responsive Breakpoints

- Desktop: > 768px
- Mobile: ≤ 768px

## 🌟 Future Enhancements

- [ ] Add withdrawal functionality
- [ ] Transaction categories
- [ ] Data persistence (localStorage/API)
- [ ] Export transactions
- [ ] Dark mode toggle
- [ ] Multiple account support
- [ ] Chart visualizations

## 📄 License

MIT License - feel free to use this in your projects!

## 👨‍💻 Author

Built with ❤️ using React, TypeScript, and modern web technologies.
