/**
 * useOptimistic Demo - React 19 Feature
 *
 * useOptimistic allows you to show optimistic UI updates while an async
 * operation is in progress. If the operation fails, React automatically
 * reverts to the original state.
 *
 * This is crucial for creating responsive UIs that feel instant.
 */

import { useState, useOptimistic, useTransition } from 'react';
import type { Todo } from '../../types';
import { toggleTodo, addTodo, deleteTodo } from '../../utils/api';

// Initial demo data
const initialTodos: Todo[] = [
  { id: '1', title: 'Learn useOptimistic hook', completed: false, createdAt: new Date() },
  { id: '2', title: 'Build React 19 POC', completed: true, createdAt: new Date() },
  { id: '3', title: 'Write documentation', completed: false, createdAt: new Date() },
];

type OptimisticAction =
  | { type: 'toggle'; id: string }
  | { type: 'add'; todo: Todo }
  | { type: 'delete'; id: string };

export function UseOptimisticDemo(): React.ReactElement {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [isPending, startTransition] = useTransition();
  const [newTodoTitle, setNewTodoTitle] = useState('');

  /**
   * useOptimistic takes:
   * - The actual state
   * - An update function that receives state and action, returns optimistic state
   */
  const [optimisticTodos, addOptimisticUpdate] = useOptimistic(
    todos,
    (currentTodos: Todo[], action: OptimisticAction): Todo[] => {
      switch (action.type) {
        case 'toggle':
          return currentTodos.map((todo) =>
            todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
          );
        case 'add':
          return [action.todo, ...currentTodos];
        case 'delete':
          return currentTodos.filter((todo) => todo.id !== action.id);
        default:
          return currentTodos;
      }
    }
  );

  const handleToggle = async (id: string): Promise<void> => {
    // Apply optimistic update immediately
    addOptimisticUpdate({ type: 'toggle', id });

    startTransition(async () => {
      try {
        const updatedTodo = await toggleTodo(id);
        if (updatedTodo) {
          setTodos((prev) =>
            prev.map((todo) => (todo.id === id ? updatedTodo : todo))
          );
        }
      } catch (error) {
        // On error, the optimistic update is automatically reverted
        console.error('Failed to toggle todo:', error);
      }
    });
  };

  const handleAdd = async (): Promise<void> => {
    if (!newTodoTitle.trim()) return;

    const optimisticTodo: Todo = {
      id: `temp-${Date.now()}`,
      title: newTodoTitle,
      completed: false,
      createdAt: new Date(),
    };

    // Apply optimistic update
    addOptimisticUpdate({ type: 'add', todo: optimisticTodo });
    setNewTodoTitle('');

    startTransition(async () => {
      try {
        const newTodo = await addTodo(newTodoTitle);
        setTodos((prev) => [newTodo, ...prev]);
      } catch (error) {
        console.error('Failed to add todo:', error);
      }
    });
  };

  const handleDelete = async (id: string): Promise<void> => {
    addOptimisticUpdate({ type: 'delete', id });

    startTransition(async () => {
      try {
        await deleteTodo(id);
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
      } catch (error) {
        console.error('Failed to delete todo:', error);
      }
    });
  };

  return (
    <div className="demo-container">
      <h2>useOptimistic Hook Demo</h2>
      <p className="demo-description">
        The <code>useOptimistic</code> hook enables instant UI feedback while async
        operations complete in the background. Changes appear immediately and revert
        automatically on failure.
      </p>

      <div className="code-example">
        <h4>Key Benefits:</h4>
        <ul>
          <li>Instant UI feedback for better UX</li>
          <li>Automatic rollback on errors</li>
          <li>Works seamlessly with transitions</li>
          <li>Reduces perceived latency</li>
        </ul>
      </div>

      <div className="todo-input-container">
        <input
          type="text"
          value={newTodoTitle}
          onChange={(e) => setNewTodoTitle(e.target.value)}
          placeholder="Add a new todo..."
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          disabled={isPending}
        />
        <button onClick={handleAdd} disabled={isPending || !newTodoTitle.trim()}>
          Add Todo
        </button>
      </div>

      <ul className="todo-list">
        {optimisticTodos.map((todo) => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <label className="todo-label">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
              />
              <span className={todo.id.startsWith('temp-') ? 'optimistic' : ''}>
                {todo.title}
                {todo.id.startsWith('temp-') && ' (saving...)'}
              </span>
            </label>
            <button
              className="delete-btn"
              onClick={() => handleDelete(todo.id)}
              aria-label="Delete todo"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {isPending && <p className="status-text">Syncing with server...</p>}

      <div className="code-snippet">
        <h4>Usage:</h4>
        <pre>{`const [optimisticTodos, addOptimistic] = useOptimistic(
  todos,
  (state, action) => {
    if (action.type === 'toggle') {
      return state.map(todo =>
        todo.id === action.id
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    }
    return state;
  }
);

// Apply optimistic update immediately
addOptimistic({ type: 'toggle', id: todoId });

// Then perform actual async operation
await toggleTodoOnServer(todoId);`}</pre>
      </div>
    </div>
  );
}

export default UseOptimisticDemo;
