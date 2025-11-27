# React 19 POC (Proof of Concept)

A comprehensive demonstration of React 19's new features, optimizations, and best practices.

## Overview

This POC showcases all major React 19 features with interactive demos and detailed code examples. It serves as both a learning resource and a reference implementation for migrating to React 19.

## Features Covered

### Core Updates & Features

| Feature | Description |
|---------|-------------|
| **Actions** | Async functions for data mutations with automatic pending states |
| **useActionState** | Hook for wrapping async actions with state management |
| **useOptimistic** | Instant UI feedback with automatic rollback on failure |
| **use() API** | Read Promises and Context during render (conditional allowed) |
| **useFormStatus** | Access parent form state without prop drilling |
| **useDeferredValue** | Enhanced with `initialValue` parameter |
| **Enhanced Forms** | Native form actions with automatic reset |
| **Document Metadata** | Native `<title>`, `<meta>`, `<link>` support |

### Optimizations & Best Practices

| Feature | Description |
|---------|-------------|
| **Ref Improvements** | `ref` as prop (no forwardRef) + cleanup functions |
| **Context Improvements** | `<Context>` as provider, conditional `use()` |
| **Resource Preloading** | `prefetchDNS`, `preconnect`, `preload`, `preinit` |
| **Error Handling** | Better hydration errors, cleaner error reporting |

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm 10+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd react19-poc

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
react19-poc/
├── src/
│   ├── features/
│   │   ├── actions/          # Actions demo
│   │   ├── hooks/            # New hooks demos
│   │   │   ├── UseActionStateDemo.tsx
│   │   │   ├── UseOptimisticDemo.tsx
│   │   │   ├── UseDemo.tsx
│   │   │   ├── UseFormStatusDemo.tsx
│   │   │   └── UseDeferredValueDemo.tsx
│   │   ├── forms/            # Enhanced forms demo
│   │   ├── document-metadata/# Document metadata demo
│   │   └── optimizations/    # Optimization demos
│   │       ├── RefImprovementsDemo.tsx
│   │       ├── ContextImprovementsDemo.tsx
│   │       ├── ResourcePreloadingDemo.tsx
│   │       └── ErrorHandlingDemo.tsx
│   ├── components/
│   │   └── common/           # Shared components
│   ├── utils/                # Utility functions & mock API
│   ├── types/                # TypeScript definitions
│   ├── styles/               # Global styles
│   └── App.tsx               # Main application
├── REACT19_DOCUMENTATION.md  # Comprehensive documentation
└── README.md
```

## Tech Stack

- **React** 19.2.0
- **TypeScript** 5.x
- **Vite** 7.x
- **React DOM** 19.2.0

## Key Demonstrations

### 1. useActionState Hook

```typescript
const [state, formAction, isPending] = useActionState(
  async (prevState, formData) => {
    const result = await submitData(formData);
    return { success: result.ok, message: result.message };
  },
  initialState
);
```

### 2. useOptimistic Hook

```typescript
const [optimisticTodos, addOptimistic] = useOptimistic(
  todos,
  (state, action) => {
    if (action.type === 'add') return [...state, action.todo];
    return state;
  }
);
```

### 3. use() API

```typescript
// Read promises during render
const comments = use(commentsPromise);

// Conditional context reading
if (showTheme) {
  const theme = use(ThemeContext);
}
```

### 4. ref as Prop

```typescript
// No more forwardRef needed!
function Button({ ref, children }) {
  return <button ref={ref}>{children}</button>;
}
```

### 5. Resource Preloading

```typescript
import { preload, preinit } from 'react-dom';

preload('/fonts/custom.woff2', { as: 'font' });
preinit('/scripts/critical.js', { as: 'script' });
```

## Documentation

For comprehensive documentation including all features, migration guides, and best practices, see [REACT19_DOCUMENTATION.md](./REACT19_DOCUMENTATION.md).

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 15+
- Edge 90+

## Resources

- [Official React 19 Announcement](https://react.dev/blog/2024/12/05/react-19)
- [React 19 Upgrade Guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)
- [React Documentation](https://react.dev)

## License

MIT
