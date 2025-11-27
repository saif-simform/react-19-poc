# React 19 Features Documentation

A comprehensive guide to React 19's new features, optimizations, and best practices.

**React Version:** 19.2.0
**Release Date:** December 2024
**Author:** React Team

---

## Table of Contents

1. [Core Updates & Features](#1-core-updates--features)
   - [1.1 Actions](#11-actions)
   - [1.2 useActionState Hook](#12-useactionstate-hook)
   - [1.3 useOptimistic Hook](#13-useoptimistic-hook)
   - [1.4 use() API](#14-use-api)
   - [1.5 useFormStatus Hook](#15-useformstatus-hook)
   - [1.6 Enhanced useDeferredValue](#16-enhanced-usedeferredvalue)
   - [1.7 Enhanced Form Handling](#17-enhanced-form-handling)
   - [1.8 Document Metadata Support](#18-document-metadata-support)
2. [Optimizations & Best Practices](#2-optimizations--best-practices)
   - [2.1 Ref Improvements](#21-ref-improvements)
   - [2.2 Context Improvements](#22-context-improvements)
   - [2.3 Resource Preloading APIs](#23-resource-preloading-apis)
   - [2.4 Improved Error Handling](#24-improved-error-handling)
   - [2.5 React Compiler](#25-react-compiler)
   - [2.6 Performance Best Practices](#26-performance-best-practices)

---

## 1. Core Updates & Features

### 1.1 Actions

Actions are a new paradigm for handling data mutations in React 19. An **Action** is an async function used within a transition.

#### Key Concepts

- Actions automatically manage pending states
- They integrate seamlessly with forms
- Error handling is streamlined
- Support for optimistic updates

#### Basic Usage

```typescript
import { useTransition } from 'react';

function UpdateButton() {
  const [isPending, startTransition] = useTransition();

  const handleUpdate = async () => {
    startTransition(async () => {
      await updateDataOnServer();
      // UI updates after completion
    });
  };

  return (
    <button onClick={handleUpdate} disabled={isPending}>
      {isPending ? 'Updating...' : 'Update'}
    </button>
  );
}
```

#### Form Actions

```typescript
async function submitAction(formData: FormData) {
  const name = formData.get('name');
  await saveToDatabase(name);
}

function ContactForm() {
  return (
    <form action={submitAction}>
      <input name="name" required />
      <button type="submit">Submit</button>
    </form>
  );
}
```

---

### 1.2 useActionState Hook

`useActionState` wraps an async action and returns the current state, a form action function, and a pending indicator.

#### Signature

```typescript
const [state, formAction, isPending] = useActionState(
  actionFn,
  initialState,
  permalink? // optional
);
```

#### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `actionFn` | `(prevState, formData) => Promise<State>` | Async function to handle form submission |
| `initialState` | `State` | Initial state value |
| `permalink` | `string` (optional) | URL for progressive enhancement |

#### Example

```typescript
import { useActionState } from 'react';

interface FormState {
  message: string | null;
  success: boolean;
}

async function submitForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = await api.submit(formData);
  return {
    message: result.message,
    success: result.ok,
  };
}

function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitForm, {
    message: null,
    success: false,
  });

  return (
    <form action={formAction}>
      <input name="email" type="email" disabled={isPending} />
      <button disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit'}
      </button>
      {state.message && <p>{state.message}</p>}
    </form>
  );
}
```

---

### 1.3 useOptimistic Hook

`useOptimistic` enables instant UI feedback by showing optimistic state while async operations complete.

#### Signature

```typescript
const [optimisticState, addOptimistic] = useOptimistic(
  state,
  updateFn
);
```

#### Example: Todo List with Optimistic Updates

```typescript
import { useOptimistic, useTransition } from 'react';

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isPending, startTransition] = useTransition();

  const [optimisticTodos, addOptimistic] = useOptimistic(
    todos,
    (state, newTodo: Todo) => [...state, newTodo]
  );

  const addTodo = async (title: string) => {
    const optimisticTodo = {
      id: `temp-${Date.now()}`,
      title,
      completed: false,
    };

    // Show immediately
    addOptimistic(optimisticTodo);

    startTransition(async () => {
      const savedTodo = await api.createTodo(title);
      setTodos((prev) => [...prev, savedTodo]);
    });
  };

  return (
    <ul>
      {optimisticTodos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
}
```

#### Automatic Rollback

If the async operation fails, React automatically reverts to the original state.

---

### 1.4 use() API

The `use()` API reads resources (Promises, Context) during render. Unlike hooks, it can be called conditionally.

#### Reading Promises

```typescript
import { use, Suspense } from 'react';

function Comments({ commentsPromise }: { commentsPromise: Promise<Comment[]> }) {
  // Suspends until promise resolves
  const comments = use(commentsPromise);

  return (
    <ul>
      {comments.map((c) => (
        <li key={c.id}>{c.text}</li>
      ))}
    </ul>
  );
}

// Usage with Suspense boundary
<Suspense fallback={<Loading />}>
  <Comments commentsPromise={fetchComments()} />
</Suspense>
```

#### Conditional Context Reading

```typescript
function ConditionalTheme({ showTheme }: { showTheme: boolean }) {
  // Unlike useContext, use() CAN be conditional!
  if (showTheme) {
    const theme = use(ThemeContext);
    return <div style={{ background: theme.bg }}>Themed!</div>;
  }
  return <div>No theme</div>;
}
```

#### Key Differences from Hooks

| Feature | Hooks | use() |
|---------|-------|-------|
| Conditional calls | Not allowed | Allowed |
| Inside loops | Not allowed | Allowed |
| Suspense integration | Manual | Automatic |
| Context reading | useContext | use(Context) |

---

### 1.5 useFormStatus Hook

`useFormStatus` provides form submission state to child components without prop drilling.

#### Signature

```typescript
const { pending, data, method, action } = useFormStatus();
```

#### Return Values

| Property | Type | Description |
|----------|------|-------------|
| `pending` | `boolean` | True during form submission |
| `data` | `FormData \| null` | Submitted form data |
| `method` | `string` | Form method (GET/POST) |
| `action` | `string \| function` | Form action |

#### Example: Reusable Submit Button

```typescript
import { useFormStatus } from 'react-dom';

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : children}
    </button>
  );
}

// Usage - no props needed!
<form action={submitAction}>
  <input name="email" />
  <SubmitButton>Send</SubmitButton>
</form>
```

---

### 1.6 Enhanced useDeferredValue

React 19 adds an `initialValue` parameter to `useDeferredValue`.

#### New Signature

```typescript
const deferredValue = useDeferredValue(value, initialValue?);
```

#### Example

```typescript
function SearchResults() {
  const [query, setQuery] = useState('');

  // NEW: Second parameter is initialValue
  const deferredQuery = useDeferredValue(query, '');

  // On initial render: deferredQuery = '' (no blocking)
  // On updates: deferredQuery lags behind query

  const isStale = query !== deferredQuery;

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <div style={{ opacity: isStale ? 0.7 : 1 }}>
        <ExpensiveList query={deferredQuery} />
      </div>
    </>
  );
}
```

---

### 1.7 Enhanced Form Handling

React 19 revolutionizes form handling with native action support.

#### Key Enhancements

1. **Async form actions** - Pass async functions to `action` prop
2. **Automatic form reset** - Forms reset on successful submission
3. **Button formAction** - Individual buttons can have their own actions
4. **Progressive enhancement** - Works without JavaScript

#### Form with Multiple Actions

```typescript
function TodoForm() {
  return (
    <form>
      <input name="title" />
      <button formAction={saveAction}>Save</button>
      <button formAction={saveDraftAction}>Save Draft</button>
      <button formAction={deleteAction}>Delete</button>
    </form>
  );
}
```

---

### 1.8 Document Metadata Support

React 19 natively supports document head elements without third-party libraries.

#### Supported Elements

- `<title>`
- `<meta>`
- `<link>`

#### Example

```typescript
function ProductPage({ product }) {
  return (
    <>
      {/* These automatically hoist to <head> */}
      <title>{product.name} | My Store</title>
      <meta name="description" content={product.description} />
      <meta property="og:image" content={product.image} />
      <link rel="canonical" href={`/products/${product.id}`} />

      <div className="product">
        <h1>{product.name}</h1>
        {/* ... */}
      </div>
    </>
  );
}
```

#### Stylesheet Precedence

```typescript
// Stylesheets automatically ordered by precedence
<link rel="stylesheet" href="/base.css" precedence="low" />
<link rel="stylesheet" href="/theme.css" precedence="medium" />
<link rel="stylesheet" href="/critical.css" precedence="high" />
```

---

## 2. Optimizations & Best Practices

### 2.1 Ref Improvements

#### ref as a Prop

No more `forwardRef` wrapper needed!

```typescript
// Before (React 18)
const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  return <button ref={ref} {...props} />;
});

// After (React 19)
function Button({ ref, ...props }: ButtonProps) {
  return <button ref={ref} {...props} />;
}
```

#### Ref Cleanup Functions

```typescript
function Component() {
  const refCallback = (element: HTMLDivElement | null) => {
    if (element) {
      const observer = new ResizeObserver(handleResize);
      observer.observe(element);

      // NEW: Return cleanup function!
      return () => observer.disconnect();
    }
  };

  return <div ref={refCallback}>Observed</div>;
}
```

---

### 2.2 Context Improvements

#### Simplified Provider Syntax

```typescript
// Before (React 18)
<ThemeContext.Provider value={theme}>
  <App />
</ThemeContext.Provider>

// After (React 19)
<ThemeContext value={theme}>
  <App />
</ThemeContext>
```

---

### 2.3 Resource Preloading APIs

React 19 introduces new APIs for resource loading optimization.

#### Available Functions

```typescript
import { prefetchDNS, preconnect, preload, preinit } from 'react-dom';

// DNS prefetch
prefetchDNS('https://api.example.com');

// Early connection
preconnect('https://cdn.example.com', { crossOrigin: 'anonymous' });

// Preload (download, don't execute)
preload('/fonts/custom.woff2', {
  as: 'font',
  type: 'font/woff2',
  crossOrigin: 'anonymous',
});

// Preinit (download AND execute/apply)
preinit('/scripts/analytics.js', { as: 'script' });
preinit('/styles/critical.css', { as: 'style', precedence: 'high' });
```

#### Practical Pattern: Route Preloading

```typescript
function Navigation() {
  const preloadRoute = (route: string) => {
    preload(`/scripts/${route}.js`, { as: 'script' });
    preload(`/styles/${route}.css`, { as: 'style' });
  };

  return (
    <nav>
      <Link
        to="/dashboard"
        onMouseEnter={() => preloadRoute('dashboard')}
      >
        Dashboard
      </Link>
    </nav>
  );
}
```

---

### 2.4 Improved Error Handling

#### Better Hydration Errors

React 19 shows clear diffs for hydration mismatches:

```
// Before (React 18)
Text content did not match. Server: "Hello" Client: "World"
(multiple duplicate warnings)

// After (React 19)
Hydration Mismatch:
  - Server: "Hello"
  + Client: "World"
(single, clear error with component location)
```

#### Error Boundary Best Practices

```typescript
class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // React 19: Cleaner info, no duplicates
    logToService(error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

---

### 2.5 React Compiler

The React Compiler (production-ready in React 19) automatically optimizes your code.

#### What It Handles

- Automatic memoization (replaces `useMemo`, `useCallback`)
- Component memoization (replaces `React.memo`)
- Render optimization

#### Migration Guide

```typescript
// Before: Manual optimization
const MemoizedComponent = memo(function Component({ data }) {
  const processed = useMemo(() => expensiveCalc(data), [data]);
  const handler = useCallback(() => doSomething(data), [data]);
  return <div onClick={handler}>{processed}</div>;
});

// After: Let the compiler handle it
function Component({ data }) {
  const processed = expensiveCalc(data);
  const handler = () => doSomething(data);
  return <div onClick={handler}>{processed}</div>;
}
```

---

### 2.6 Performance Best Practices

#### 1. Use Actions for Data Mutations

```typescript
// Good: Using Actions
startTransition(async () => {
  await updateData();
});

// Avoid: Manual state management for async
setLoading(true);
try {
  await updateData();
} finally {
  setLoading(false);
}
```

#### 2. Leverage Optimistic Updates

```typescript
// Show feedback immediately
addOptimistic({ type: 'add', item: newItem });
// Then sync with server
await saveToServer(newItem);
```

#### 3. Use Resource Preloading

```typescript
// Preload on user intent
onMouseEnter={() => preload('/heavy-component.js', { as: 'script' })}
```

#### 4. Prefer use() for Async Data

```typescript
// Good: Suspense-based data fetching
function Comments({ promise }) {
  const data = use(promise);
  return <List items={data} />;
}

// Wrap with Suspense
<Suspense fallback={<Skeleton />}>
  <Comments promise={fetchComments()} />
</Suspense>
```

#### 5. Strategic Error Boundaries

```typescript
// Place boundaries at feature boundaries
<ErrorBoundary fallback={<WidgetError />}>
  <Widget />
</ErrorBoundary>

<ErrorBoundary fallback={<DashboardError />}>
  <Dashboard />
</ErrorBoundary>
```

---

## Migration Checklist

- [ ] Update React to version 19.x
- [ ] Replace `forwardRef` with ref as prop
- [ ] Replace `Context.Provider` with `Context`
- [ ] Adopt `useActionState` for form handling
- [ ] Implement `useOptimistic` for better UX
- [ ] Use `use()` for async data in Suspense boundaries
- [ ] Add resource preloading for critical paths
- [ ] Remove manual memoization (if using React Compiler)
- [ ] Update error boundaries for new error format
- [ ] Migrate document head management to native support

---

## Resources

- [Official React 19 Blog Post](https://react.dev/blog/2024/12/05/react-19)
- [React Documentation](https://react.dev)
- [React 19 Upgrade Guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)

---

*Document Version: 1.0*
*Last Updated: November 2024*
