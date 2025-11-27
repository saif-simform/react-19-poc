/**
 * use() API Demo - React 19 Feature
 *
 * The `use` API is a new way to read resources (Promises, Context) during render.
 * Unlike other hooks, `use` can be called conditionally and in loops.
 *
 * Key differences from useContext and other hooks:
 * - Can be called inside conditionals and loops
 * - Suspends rendering when reading pending Promises
 * - Works with Context without the "use" prefix naming convention
 */

import { use, Suspense, useState, createContext } from 'react';
import type { Comment } from '../../types';
import { fetchComments } from '../../utils/api';

// Theme context for demonstrating use() with Context
interface ThemeContextValue {
  theme: 'light' | 'dark';
  primaryColor: string;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  primaryColor: '#3b82f6',
});

// Component that reads Promise using use()
interface CommentsListProps {
  commentsPromise: Promise<Comment[]>;
}

function CommentsList({ commentsPromise }: CommentsListProps): React.ReactElement {
  // use() suspends until the Promise resolves
  const comments = use(commentsPromise);

  // use() can also read Context (can be called conditionally!)
  const theme = use(ThemeContext);

  return (
    <div
      className="comments-container"
      style={{
        background: theme.theme === 'dark' ? '#1f2937' : '#f9fafb',
        borderColor: theme.primaryColor,
      }}
    >
      <h4 style={{ color: theme.primaryColor }}>
        Comments ({comments.length})
      </h4>
      {comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <ul className="comments-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment-item">
              <strong>{comment.author}:</strong> {comment.content}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Conditional use() demonstration
interface ConditionalContentProps {
  showDetails: boolean;
  dataPromise: Promise<Comment[]>;
}

function ConditionalContent({ showDetails, dataPromise }: ConditionalContentProps): React.ReactElement {
  // Unlike hooks, use() CAN be called conditionally!
  if (showDetails) {
    const data = use(dataPromise);
    return (
      <div className="conditional-content">
        <h4>Conditional Data Loaded!</h4>
        <p>Found {data.length} items when showDetails is true.</p>
      </div>
    );
  }

  return (
    <div className="conditional-content">
      <p>Toggle "Show Details" to load data conditionally using use()</p>
    </div>
  );
}

export function UseDemo(): React.ReactElement {
  const [postId, setPostId] = useState('1');
  const [showDetails, setShowDetails] = useState(false);
  const [themeValue, setThemeValue] = useState<ThemeContextValue>({
    theme: 'light',
    primaryColor: '#3b82f6',
  });

  // Create Promise for comments - this will be consumed by use()
  const commentsPromise = fetchComments(postId);

  const toggleTheme = (): void => {
    setThemeValue((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  return (
    <div className="demo-container">
      <h2>use() API Demo</h2>
      <p className="demo-description">
        The <code>use()</code> API reads resources like Promises and Context during render.
        Unlike hooks, it can be called conditionally and inside loops.
      </p>

      <div className="code-example">
        <h4>Key Features:</h4>
        <ul>
          <li>Read Promises during render (with Suspense)</li>
          <li>Read Context without useContext</li>
          <li>Can be called conditionally</li>
          <li>Can be called inside loops</li>
          <li>Works with async data fetching patterns</li>
        </ul>
      </div>

      <div className="demo-controls">
        <button onClick={toggleTheme}>
          Toggle Theme ({themeValue.theme})
        </button>
        <button onClick={() => setPostId(String(Math.ceil(Math.random() * 3)))}>
          Load Different Comments
        </button>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={showDetails}
            onChange={(e) => setShowDetails(e.target.checked)}
          />
          Show Details (conditional use)
        </label>
      </div>

      <ThemeContext value={themeValue}>
        {/* Suspense boundary for Promise-based use() */}
        <Suspense fallback={<div className="loading">Loading comments...</div>}>
          <CommentsList commentsPromise={commentsPromise} />
        </Suspense>

        {/* Demonstrating conditional use() */}
        <Suspense fallback={<div className="loading">Loading conditional data...</div>}>
          <ConditionalContent
            showDetails={showDetails}
            dataPromise={fetchComments('1')}
          />
        </Suspense>
      </ThemeContext>

      <div className="code-snippet">
        <h4>Usage with Promises:</h4>
        <pre>{`// use() reads the Promise and suspends until resolved
function Comments({ commentsPromise }) {
  const comments = use(commentsPromise);
  return <ul>{comments.map(c => <li key={c.id}>{c.text}</li>)}</ul>;
}

// Wrap with Suspense for loading state
<Suspense fallback={<Loading />}>
  <Comments commentsPromise={fetchComments()} />
</Suspense>`}</pre>
      </div>

      <div className="code-snippet">
        <h4>Usage with Context (conditional):</h4>
        <pre>{`function Component({ showTheme }) {
  // Unlike useContext, use() CAN be conditional!
  if (showTheme) {
    const theme = use(ThemeContext);
    return <div style={{ color: theme.primaryColor }}>Themed!</div>;
  }
  return <div>No theme</div>;
}`}</pre>
      </div>
    </div>
  );
}

export default UseDemo;
