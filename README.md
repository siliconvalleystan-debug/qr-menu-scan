# QR Menu - Restaurant Digital Menu System

A modern, responsive restaurant QR menu application built with React and Vite.

## 🏗️ Project Structure

This project follows industry best practices with a clean, modular architecture:

```
src/
├── components/           # React components organized by feature
│   ├── common/          # Reusable UI components (Button, Modal, etc.)
│   ├── features/        # Feature-specific components (Menu, Cart, etc.)
│   ├── layouts/         # Layout components (Hero, Header, etc.)
│   ├── modals/          # Modal dialogs
│   └── MenuLayout.jsx   # Main layout container
├── hooks/               # Custom React hooks for business logic
│   ├── useCart.js       # Cart management
│   ├── useConversion.js # Conversion tracking
│   ├── useModals.js     # Modal state management
│   ├── useOrders.js     # Order history management
│   └── useTable.js      # Table assignment
├── utils/               # Utility functions
│   ├── cart.js          # Cart operations
│   ├── format.js        # Formatting utilities
│   ├── orders.js        # Order operations
│   └── storage.js       # LocalStorage management
├── constants/           # Application constants
│   ├── app.js           # App-wide constants
│   ├── menu.js          # Menu data
│   └── storage.js       # Storage keys
├── styles/              # Global styles
│   └── main.css         # Main stylesheet
├── App.jsx              # Main app component
└── main.jsx             # Application entry point
```

## ✨ Key Features

- **Modular Architecture**: Clean separation of concerns with components, hooks, utilities, and constants
- **Custom Hooks**: Reusable business logic encapsulated in custom hooks
- **LocalStorage Persistence**: Cart and orders persist across page refreshes
- **Multi-tab Sync**: Real-time synchronization across browser tabs
- **Responsive Design**: Mobile-first responsive layout
- **Accessibility**: ARIA labels and keyboard navigation support
- **Type Safety**: Well-structured data normalization and validation

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Architecture Overview

### Components Organization

- **common/**: Reusable UI components without business logic
- **features/**: Feature-specific components (MenuCard, CartPanel)
- **layouts/**: Layout and container components
- **modals/**: Modal dialog components

### Custom Hooks

- **useTable**: Manages table assignment and persistence
- **useCart**: Handles cart state, storage, and operations
- **useOrders**: Manages order history and confirmed items
- **useConversion**: Tracks user conversion prompts
- **useModals**: Centralized modal state and keyboard handling

### Utilities

All utility functions are pure, testable functions with clear responsibilities:
- Data normalization and validation
- Storage operations with error handling
- Formatting and calculations

## 🔧 Adding New Features

### Adding a New Component

1. Create component in appropriate folder:
   - UI elements → `components/common/`
   - Features → `components/features/`
   - Layouts → `components/layouts/`

2. Keep components focused and reusable

### Adding a New Hook

1. Create hook file in `src/hooks/`
2. Follow naming convention: `use[FeatureName]`
3. Return an object with clear property names

### Adding Constants

1. Add to appropriate constant file in `src/constants/`
2. Export with descriptive names
3. Group related constants together

## 🧪 Code Quality

- No linting errors
- Consistent file structure
- Clear naming conventions
- Separation of concerns
- Reusable components and hooks

## 📝 Notes

- All data is stored in localStorage for client-side persistence
- No backend required for basic functionality
- Easily extensible for adding backend integration
- Follows React best practices and modern patterns

## 📄 License

MIT

