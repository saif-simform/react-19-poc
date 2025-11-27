/**
 * useDeferredValue Enhanced Demo - React 19 Feature
 *
 * React 19 enhances useDeferredValue with a new `initialValue` option.
 * This allows you to specify what value to show on the initial render
 * before the deferred value is calculated.
 *
 * This is particularly useful for:
 * - Preventing layout shifts on initial render
 * - Showing placeholder content immediately
 * - Optimizing expensive computations
 */

import { useState, useDeferredValue, useMemo, useTransition } from 'react';

// Simulate expensive filtering operation
function filterItems(items: string[], query: string): string[] {
  // Artificial delay to simulate expensive computation
  const start = performance.now();
  while (performance.now() - start < 2) {
    // Busy wait to simulate heavy computation
  }

  if (!query.trim()) return items;

  return items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );
}

// Generate a large list of items
const generateItems = (): string[] => {
  const categories = ['React', 'JavaScript', 'TypeScript', 'Node.js', 'CSS', 'HTML'];
  const actions = ['Tutorial', 'Guide', 'Course', 'Workshop', 'Bootcamp', 'Masterclass'];
  const levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  const items: string[] = [];
  for (let i = 0; i < 5000; i++) {
    const category = categories[i % categories.length];
    const action = actions[i % actions.length];
    const level = levels[i % levels.length];
    items.push(`${category} ${action} - ${level} Level #${i + 1}`);
  }
  return items;
};

const allItems = generateItems();

// Heavy component that renders filtered results
interface FilteredListProps {
  query: string;
  items: string[];
}

function FilteredList({ query, items }: FilteredListProps): React.ReactElement {
  const filteredItems = useMemo(
    () => filterItems(items, query),
    [items, query]
  );

  return (
    <div className="filtered-list">
      <p className="result-count">
        Showing {filteredItems.length} of {items.length} items
        {query && ` matching "${query}"`}
      </p>
      <ul className="item-list">
        {filteredItems.slice(0, 100).map((item, index) => (
          <li key={index} className="list-item">
            {item}
          </li>
        ))}
        {filteredItems.length > 100 && (
          <li className="list-item more-items">
            ... and {filteredItems.length - 100} more items
          </li>
        )}
      </ul>
    </div>
  );
}

export function UseDeferredValueDemo(): React.ReactElement {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  /**
   * React 19 Enhancement: initialValue option
   *
   * useDeferredValue now accepts an optional initialValue parameter.
   * On initial render, the hook returns initialValue instead of the input value.
   * This prevents blocking the initial render with expensive computations.
   */
  const deferredQuery = useDeferredValue(query, ''); // '' is the initialValue

  // Visual indicator when deferred value is stale
  const isStale = query !== deferredQuery;

  return (
    <div className="demo-container">
      <h2>useDeferredValue Enhanced Demo</h2>
      <p className="demo-description">
        React 19 adds an <code>initialValue</code> option to <code>useDeferredValue</code>.
        This optimizes initial render performance by deferring expensive computations.
      </p>

      <div className="code-example">
        <h4>React 19 Enhancement:</h4>
        <ul>
          <li>New <code>initialValue</code> parameter</li>
          <li>Prevents blocking initial render</li>
          <li>Better control over deferred state</li>
          <li>Smoother user experience</li>
        </ul>
      </div>

      <div className="search-container">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            startTransition(() => {
              setQuery(e.target.value);
            });
          }}
          placeholder="Search 5,000 items..."
          className="search-input"
        />

        <div className="status-indicators">
          {isStale && (
            <span className="stale-indicator">
              ⏳ Updating results...
            </span>
          )}
          {isPending && (
            <span className="pending-indicator">
              Processing...
            </span>
          )}
        </div>
      </div>

      <div
        className="results-container"
        style={{ opacity: isStale ? 0.7 : 1, transition: 'opacity 0.2s' }}
      >
        <FilteredList query={deferredQuery} items={allItems} />
      </div>

      <div className="code-snippet">
        <h4>React 19 Syntax:</h4>
        <pre>{`// NEW in React 19: initialValue parameter
const deferredQuery = useDeferredValue(query, '');
//                                            ↑
//                              Initial value (shown on first render)

// On initial render: deferredQuery = '' (initialValue)
// On subsequent renders: deferredQuery defers behind query`}</pre>
      </div>

      <div className="code-snippet">
        <h4>Comparison - Before React 19:</h4>
        <pre>{`// React 18 - No initialValue option
const deferredQuery = useDeferredValue(query);
// Initial render could block if query was expensive to process

// React 19 - With initialValue
const deferredQuery = useDeferredValue(query, '');
// Initial render uses '', preventing any blocking`}</pre>
      </div>

      <div className="code-snippet">
        <h4>Best Practice - Combining with useTransition:</h4>
        <pre>{`const [query, setQuery] = useState('');
const [isPending, startTransition] = useTransition();
const deferredQuery = useDeferredValue(query, '');

// Update in transition for non-blocking UI
<input
  onChange={(e) => {
    startTransition(() => setQuery(e.target.value));
  }}
/>

// Show stale indicator when values differ
const isStale = query !== deferredQuery;
<div style={{ opacity: isStale ? 0.7 : 1 }}>
  <ExpensiveList query={deferredQuery} />
</div>`}</pre>
      </div>
    </div>
  );
}

export default UseDeferredValueDemo;
