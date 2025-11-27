/**
 * Context Improvements Demo - React 19 Feature
 *
 * React 19 simplifies Context usage:
 *
 * 1. Use <Context> directly as provider instead of <Context.Provider>
 * 2. The `use()` API can read context conditionally
 *
 * These changes make context more intuitive and flexible.
 */

import { createContext, useState, use } from 'react';

// Create contexts
interface UserContextType {
  user: { name: string; role: string } | null;
  login: (name: string, role: string) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | null>(null);

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
});

interface LocaleContextType {
  locale: string;
  setLocale: (locale: string) => void;
}

const LocaleContext = createContext<LocaleContextType>({
  locale: 'en',
  setLocale: () => {},
});

// Component using the NEW <Context> syntax as provider
function NewContextProviderDemo(): React.ReactElement {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [locale, setLocale] = useState('en');

  const userValue: UserContextType = {
    user,
    login: (name, role) => setUser({ name, role }),
    logout: () => setUser(null),
  };

  const themeValue: ThemeContextType = {
    theme,
    toggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
  };

  const localeValue: LocaleContextType = {
    locale,
    setLocale,
  };

  return (
    <div className="context-section">
      <h3>New Provider Syntax</h3>
      <p>
        Use <code>&lt;Context&gt;</code> directly instead of{' '}
        <code>&lt;Context.Provider&gt;</code>
      </p>

      {/* React 19: Use Context directly as JSX element! */}
      <UserContext value={userValue}>
        <ThemeContext value={themeValue}>
          <LocaleContext value={localeValue}>
            <ContextConsumerDemo />
          </LocaleContext>
        </ThemeContext>
      </UserContext>

      <div className="code-comparison">
        <div className="code-block">
          <h4>Before (React 18):</h4>
          <pre>{`<UserContext.Provider value={userValue}>
  <ThemeContext.Provider value={themeValue}>
    <App />
  </ThemeContext.Provider>
</UserContext.Provider>`}</pre>
        </div>

        <div className="code-block">
          <h4>After (React 19):</h4>
          <pre>{`<UserContext value={userValue}>
  <ThemeContext value={themeValue}>
    <App />
  </ThemeContext>
</UserContext>`}</pre>
        </div>
      </div>
    </div>
  );
}

// Component consuming contexts
function ContextConsumerDemo(): React.ReactElement {
  // Using the use() API - can be conditional!
  const userContext = use(UserContext);
  const themeContext = use(ThemeContext);
  const localeContext = use(LocaleContext);

  return (
    <div
      className="consumer-demo"
      style={{
        background: themeContext.theme === 'dark' ? '#1f2937' : '#f9fafb',
        color: themeContext.theme === 'dark' ? '#f9fafb' : '#1f2937',
      }}
    >
      <h4>Context Consumer</h4>

      <div className="context-values">
        <div className="value-card">
          <strong>User:</strong>
          {userContext?.user ? (
            <span>
              {userContext.user.name} ({userContext.user.role})
            </span>
          ) : (
            <span>Not logged in</span>
          )}
        </div>

        <div className="value-card">
          <strong>Theme:</strong> {themeContext.theme}
        </div>

        <div className="value-card">
          <strong>Locale:</strong> {localeContext.locale}
        </div>
      </div>

      <div className="context-controls">
        {userContext?.user ? (
          <button onClick={userContext.logout}>Logout</button>
        ) : (
          <button onClick={() => userContext?.login('John Doe', 'Admin')}>
            Login as Admin
          </button>
        )}

        <button onClick={themeContext.toggleTheme}>
          Toggle Theme
        </button>

        <select
          value={localeContext.locale}
          onChange={(e) => localeContext.setLocale(e.target.value)}
        >
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
        </select>
      </div>
    </div>
  );
}

// Demo: Conditional context reading with use()
function ConditionalContextDemo(): React.ReactElement {
  const [showUserInfo, setShowUserInfo] = useState(false);

  return (
    <div className="context-section">
      <h3>Conditional Context with use()</h3>
      <p>
        Unlike <code>useContext</code>, the <code>use()</code> API can be called
        conditionally!
      </p>

      <UserContext value={{
        user: { name: 'Jane Smith', role: 'Developer' },
        login: () => {},
        logout: () => {},
      }}>
        <div className="conditional-demo">
          <label>
            <input
              type="checkbox"
              checked={showUserInfo}
              onChange={(e) => setShowUserInfo(e.target.checked)}
            />
            Show user info (triggers conditional context read)
          </label>

          <ConditionalContextConsumer showUserInfo={showUserInfo} />
        </div>
      </UserContext>

      <div className="code-snippet">
        <h4>Conditional use() Pattern:</h4>
        <pre>{`function Component({ showDetails }) {
  // This would ERROR with useContext!
  // But use() allows it in React 19
  if (showDetails) {
    const user = use(UserContext);
    return <UserDetails user={user} />;
  }
  return <p>Toggle to show details</p>;
}`}</pre>
      </div>
    </div>
  );
}

function ConditionalContextConsumer({ showUserInfo }: { showUserInfo: boolean }): React.ReactElement {
  // Conditional context reading - only possible with use()!
  if (showUserInfo) {
    const userContext = use(UserContext);
    return (
      <div className="conditional-result">
        <p>
          <strong>User from conditional use():</strong>{' '}
          {userContext?.user?.name} - {userContext?.user?.role}
        </p>
      </div>
    );
  }

  return (
    <div className="conditional-result">
      <p>Context not read (checkbox unchecked)</p>
    </div>
  );
}

export function ContextImprovementsDemo(): React.ReactElement {
  return (
    <div className="demo-container">
      <h2>Context Improvements - React 19 Feature</h2>
      <p className="demo-description">
        React 19 simplifies Context with a cleaner provider syntax and
        conditional reading via the <code>use()</code> API.
      </p>

      <div className="code-example">
        <h4>Key Improvements:</h4>
        <ul>
          <li>
            <code>&lt;Context&gt;</code> replaces <code>&lt;Context.Provider&gt;</code>
          </li>
          <li>
            <code>use()</code> can read context conditionally
          </li>
          <li>Cleaner, more concise syntax</li>
          <li>Better alignment with other React patterns</li>
        </ul>
      </div>

      <NewContextProviderDemo />
      <ConditionalContextDemo />

      <div className="best-practices">
        <h4>Migration Guide:</h4>
        <ul>
          <li>
            Replace <code>Context.Provider</code> with just <code>Context</code>
          </li>
          <li>
            Consider <code>use()</code> when you need conditional context access
          </li>
          <li>
            <code>useContext</code> still works and is fine for most cases
          </li>
          <li>
            Use <code>use()</code> for dynamic, conditional scenarios
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ContextImprovementsDemo;
