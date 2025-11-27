/**
 * Ref Improvements Demo - React 19 Feature
 *
 * React 19 introduces significant improvements to refs:
 *
 * 1. ref as a prop - No more forwardRef needed for function components
 * 2. Ref cleanup functions - Return a cleanup function from ref callbacks
 *
 * These changes simplify code and improve the developer experience.
 */

import { useRef, useState, useCallback } from 'react';

// OLD WAY - React 18: Using forwardRef (still works but no longer needed)
// import { forwardRef } from 'react';
// const OldButton = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
//   return <button ref={ref} {...props} />;
// });

// NEW WAY - React 19: ref as a regular prop!
interface ButtonProps {
  children: React.ReactNode;
  ref?: React.Ref<HTMLButtonElement>;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

/**
 * In React 19, function components can receive ref as a regular prop
 * No forwardRef wrapper needed!
 */
function ModernButton({ children, ref, variant = 'primary', onClick }: ButtonProps): React.ReactElement {
  return (
    <button
      ref={ref}
      className={`modern-button ${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// Input component with ref as prop
interface InputProps {
  ref?: React.Ref<HTMLInputElement>;
  label: string;
  name: string;
  placeholder?: string;
}

function ModernInput({ ref, label, name, placeholder }: InputProps): React.ReactElement {
  return (
    <div className="modern-input">
      <label htmlFor={name}>{label}</label>
      <input
        ref={ref}
        id={name}
        name={name}
        placeholder={placeholder}
      />
    </div>
  );
}

// Demo: ref as prop
function RefAsPropDemo(): React.ReactElement {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const focusInput = (): void => {
    inputRef.current?.focus();
  };

  const highlightButton = (): void => {
    if (buttonRef.current) {
      buttonRef.current.style.transform = 'scale(1.1)';
      setTimeout(() => {
        if (buttonRef.current) {
          buttonRef.current.style.transform = 'scale(1)';
        }
      }, 200);
    }
  };

  return (
    <div className="ref-demo-section">
      <h3>ref as a Prop (No forwardRef!)</h3>
      <p>Function components can now receive ref directly as a prop.</p>

      <div className="demo-area">
        <ModernInput
          ref={inputRef}
          label="Username"
          name="username"
          placeholder="Enter username"
        />

        <div className="button-row">
          <ModernButton ref={buttonRef} variant="primary">
            Ref Button
          </ModernButton>

          <button onClick={focusInput}>Focus Input</button>
          <button onClick={highlightButton}>Highlight Button</button>
        </div>
      </div>

      <div className="code-comparison">
        <div className="code-block">
          <h4>Before (React 18):</h4>
          <pre>{`// Required forwardRef wrapper
const Button = forwardRef<HTMLButtonElement, Props>(
  (props, ref) => {
    return <button ref={ref} {...props} />;
  }
);`}</pre>
        </div>

        <div className="code-block">
          <h4>After (React 19):</h4>
          <pre>{`// ref is just a regular prop!
function Button({ ref, ...props }: Props) {
  return <button ref={ref} {...props} />;
}`}</pre>
        </div>
      </div>
    </div>
  );
}

// Demo: Ref cleanup functions
function RefCleanupDemo(): React.ReactElement {
  const [showElement, setShowElement] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string): void => {
    setLogs((prev) => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  /**
   * React 19: Ref callbacks can return cleanup functions!
   * The cleanup function runs when:
   * - Element is removed from DOM
   * - Ref callback changes
   */
  const refWithCleanup = useCallback((element: HTMLDivElement | null) => {
    if (element) {
      addLog('Element mounted - setting up...');

      // Setup: Add event listener
      const handleClick = (): void => addLog('Element clicked!');
      element.addEventListener('click', handleClick);

      // NEW in React 19: Return cleanup function!
      return () => {
        addLog('Cleanup: removing event listener');
        element.removeEventListener('click', handleClick);
      };
    }
  }, []);

  // Example with ResizeObserver
  const resizeObserverRef = useCallback((element: HTMLDivElement | null) => {
    if (element) {
      addLog('Setting up ResizeObserver');

      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          addLog(`Resized: ${Math.round(entry.contentRect.width)}x${Math.round(entry.contentRect.height)}`);
        }
      });

      observer.observe(element);

      // Cleanup function
      return () => {
        addLog('Cleanup: disconnecting ResizeObserver');
        observer.disconnect();
      };
    }
  }, []);

  return (
    <div className="ref-demo-section">
      <h3>Ref Cleanup Functions</h3>
      <p>Ref callbacks can now return cleanup functions for proper resource management.</p>

      <div className="demo-controls">
        <button onClick={() => setShowElement(!showElement)}>
          {showElement ? 'Remove Element' : 'Add Element'}
        </button>
        <button onClick={() => setLogs([])}>Clear Logs</button>
      </div>

      <div className="demo-area">
        {showElement && (
          <div ref={refWithCleanup} className="observable-element">
            Click me! (has cleanup on unmount)
          </div>
        )}

        {showElement && (
          <div
            ref={resizeObserverRef}
            className="resizable-element"
            style={{ resize: 'both', overflow: 'auto' }}
          >
            Resize me! (ResizeObserver with cleanup)
          </div>
        )}
      </div>

      <div className="log-output">
        <h4>Event Log:</h4>
        <div className="logs">
          {logs.length === 0 ? (
            <p className="no-logs">No events yet. Try toggling the element.</p>
          ) : (
            logs.map((log, i) => <div key={i} className="log-entry">{log}</div>)
          )}
        </div>
      </div>

      <div className="code-snippet">
        <h4>Ref Cleanup Pattern:</h4>
        <pre>{`// React 19: Return cleanup from ref callback
const refCallback = (element) => {
  if (element) {
    // Setup
    const observer = new ResizeObserver(handleResize);
    observer.observe(element);

    // Return cleanup function (NEW!)
    return () => {
      observer.disconnect();
    };
  }
};

<div ref={refCallback}>Observed element</div>`}</pre>
      </div>
    </div>
  );
}

export function RefImprovementsDemo(): React.ReactElement {
  return (
    <div className="demo-container">
      <h2>Ref Improvements - React 19 Feature</h2>
      <p className="demo-description">
        React 19 simplifies ref handling with two major improvements:
        ref as a regular prop and ref cleanup functions.
      </p>

      <div className="code-example">
        <h4>Key Improvements:</h4>
        <ul>
          <li><strong>ref as prop:</strong> No more forwardRef wrapper needed</li>
          <li><strong>Cleanup functions:</strong> Return cleanup from ref callbacks</li>
          <li>Cleaner, more intuitive API</li>
          <li>Better TypeScript support</li>
        </ul>
      </div>

      <RefAsPropDemo />
      <RefCleanupDemo />

      <div className="best-practices">
        <h4>Best Practices:</h4>
        <ul>
          <li>Prefer ref as prop over forwardRef in new code</li>
          <li>Use cleanup functions for observers, listeners, timers</li>
          <li>Wrap ref callbacks in useCallback if used as dependencies</li>
          <li>Return cleanup only when element is not null</li>
        </ul>
      </div>
    </div>
  );
}

export default RefImprovementsDemo;
