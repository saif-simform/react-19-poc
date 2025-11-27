/**
 * Improved Error Handling Demo - React 19 Feature
 *
 * React 19 significantly improves error handling:
 *
 * 1. Better hydration error messages with diffs
 * 2. Cleaner error reporting (no duplicate logs)
 * 3. Improved Error Boundary patterns
 *
 * This demo shows best practices for error handling in React 19.
 */

import { Component, useState, Suspense } from 'react';
import type { ReactNode, ErrorInfo } from 'react';

// Error Boundary with improved patterns
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // In React 19, error messages are cleaner and not duplicated
    this.setState({ errorInfo });
    this.props.onError?.(error, errorInfo);

    // Log to error tracking service
    console.error('Error caught by boundary:', error);
    console.error('Component stack:', errorInfo.componentStack);
  }

  handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="error-boundary-fallback">
          <h3>Something went wrong</h3>
          <details>
            <summary>Error Details</summary>
            <pre className="error-message">
              {this.state.error?.message}
            </pre>
            <pre className="error-stack">
              {this.state.errorInfo?.componentStack}
            </pre>
          </details>
          <button onClick={this.handleReset}>Try Again</button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Component that deliberately throws an error
function BuggyCounter(): React.ReactElement {
  const [count, setCount] = useState(0);

  if (count >= 3) {
    throw new Error('Counter crashed! Count exceeded safe limit.');
  }

  return (
    <div className="buggy-counter">
      <p>Counter: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>
        Increment (crashes at 3)
      </button>
    </div>
  );
}

// Async error demonstration
function AsyncErrorDemo(): React.ReactElement {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    throw new Error('Async operation failed!');
  }

  return (
    <div className="async-error-demo">
      <p>This component will throw when triggered.</p>
      <button onClick={() => setShouldError(true)}>
        Trigger Error
      </button>
    </div>
  );
}

// Custom fallback component
function CustomFallback({ reset }: { reset?: () => void }): React.ReactElement {
  return (
    <div className="custom-fallback">
      <div className="fallback-icon">⚠️</div>
      <h4>Oops! Something unexpected happened</h4>
      <p>We apologize for the inconvenience.</p>
      {reset && (
        <button onClick={reset}>Reload Component</button>
      )}
    </div>
  );
}

// Nested error boundaries demonstration
function NestedBoundariesDemo(): React.ReactElement {
  return (
    <div className="nested-boundaries">
      <h3>Nested Error Boundaries</h3>
      <p>Each section has its own error boundary for isolation.</p>

      <div className="boundary-grid">
        <ErrorBoundary
          fallback={<CustomFallback />}
          onError={(e) => console.log('Section A error:', e.message)}
        >
          <div className="boundary-section">
            <h4>Section A</h4>
            <BuggyCounter />
          </div>
        </ErrorBoundary>

        <ErrorBoundary
          fallback={<CustomFallback />}
          onError={(e) => console.log('Section B error:', e.message)}
        >
          <div className="boundary-section">
            <h4>Section B</h4>
            <AsyncErrorDemo />
          </div>
        </ErrorBoundary>

        <ErrorBoundary
          fallback={<CustomFallback />}
          onError={(e) => console.log('Section C error:', e.message)}
        >
          <div className="boundary-section">
            <h4>Section C (Safe)</h4>
            <p>This section won't crash.</p>
            <p>It continues working even when others fail.</p>
          </div>
        </ErrorBoundary>
      </div>
    </div>
  );
}

// Error handling with Suspense
function SuspenseErrorDemo(): React.ReactElement {
  return (
    <div className="suspense-error-demo">
      <h3>Error Boundaries with Suspense</h3>
      <p>Error boundaries work seamlessly with Suspense in React 19.</p>

      <ErrorBoundary>
        <Suspense fallback={<div className="loading">Loading...</div>}>
          <div className="suspense-content">
            <p>Content loaded successfully!</p>
            <p>If this had thrown during render, the error boundary would catch it.</p>
          </div>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export function ErrorHandlingDemo(): React.ReactElement {
  return (
    <div className="demo-container">
      <h2>Improved Error Handling - React 19 Feature</h2>
      <p className="demo-description">
        React 19 provides better error messages, cleaner logging, and improved
        patterns for error boundaries.
      </p>

      <div className="code-example">
        <h4>React 19 Improvements:</h4>
        <ul>
          <li>Hydration errors show clear diffs</li>
          <li>No more duplicate error logging</li>
          <li>Better component stack traces</li>
          <li>Improved error boundary integration</li>
        </ul>
      </div>

      <NestedBoundariesDemo />
      <SuspenseErrorDemo />

      <div className="code-snippet">
        <h4>Error Boundary Pattern:</h4>
        <pre>{`class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // React 19: Cleaner error info, no duplicates
    logErrorToService(error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}`}</pre>
      </div>

      <div className="code-snippet">
        <h4>React 19 Hydration Error Example:</h4>
        <pre>{`// Before React 19:
// "Text content did not match. Server: "Hello" Client: "World""
// (often with multiple duplicate warnings)

// React 19 shows a clear diff:
// Hydration Mismatch:
//   - Server: "Hello"
//   + Client: "World"
// (single, clear error with component location)`}</pre>
      </div>

      <div className="best-practices">
        <h4>Best Practices:</h4>
        <ul>
          <li>Use error boundaries to isolate failures</li>
          <li>Place boundaries at strategic points (routes, features, widgets)</li>
          <li>Provide meaningful fallback UIs</li>
          <li>Log errors to monitoring services in componentDidCatch</li>
          <li>Don't catch errors you can't handle meaningfully</li>
          <li>Use multiple boundaries for graceful degradation</li>
        </ul>
      </div>
    </div>
  );
}

export default ErrorHandlingDemo;
