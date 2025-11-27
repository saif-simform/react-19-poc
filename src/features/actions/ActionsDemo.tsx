/**
 * Actions Demo - React 19 Core Feature
 *
 * Actions are a new paradigm in React 19 for handling data mutations.
 * They are async functions that can be used in transitions and automatically
 * handle pending states, errors, and optimistic updates.
 *
 * Key concepts:
 * - Actions are async functions used with transitions
 * - They can be passed directly to form elements
 * - They integrate with useActionState for state management
 */

import { useState, useTransition, useActionState } from 'react';
import { updateUserProfile, fetchUser } from '../../utils/api';
import type { User } from '../../types';

// Simple action with useTransition
function SimpleActionDemo(): React.ReactElement {
  const [user, setUser] = useState<User | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  /**
   * Action function - async function used in a transition
   * React 19 calls these "Actions" when used with startTransition
   */
  const loadUser = async (): Promise<void> => {
    setError(null);

    startTransition(async () => {
      try {
        const fetchedUser = await fetchUser('1');
        setUser(fetchedUser);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load user');
      }
    });
  };

  return (
    <div className="action-section">
      <h3>Simple Action with useTransition</h3>
      <p>Actions are async functions wrapped in transitions.</p>

      <button onClick={loadUser} disabled={isPending}>
        {isPending ? 'Loading...' : 'Load User Data'}
      </button>

      {error && <p className="error">{error}</p>}

      {user && (
        <div className="user-card">
          <img src={user.avatar} alt={user.name} className="user-avatar" />
          <div>
            <strong>{user.name}</strong>
            <p>{user.email}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Form action with automatic handling
interface ProfileFormState {
  message: string | null;
  error: string | null;
  user: User | null;
}

async function updateProfileAction(
  prevState: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;

  if (!name?.trim() || !email?.trim()) {
    return {
      ...prevState,
      error: 'Name and email are required',
      message: null,
    };
  }

  try {
    const updatedUser = await updateUserProfile('1', { name, email });
    return {
      user: updatedUser,
      message: 'Profile updated successfully!',
      error: null,
    };
  } catch (err) {
    return {
      ...prevState,
      error: err instanceof Error ? err.message : 'Update failed',
      message: null,
    };
  }
}

function FormActionDemo(): React.ReactElement {
  const [state, formAction, isPending] = useActionState(updateProfileAction, {
    message: null,
    error: null,
    user: null,
  });

  return (
    <div className="action-section">
      <h3>Form Action with useActionState</h3>
      <p>Pass actions directly to form elements for automatic handling.</p>

      <form action={formAction} className="profile-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            defaultValue={state.user?.name || 'John Doe'}
            disabled={isPending}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            defaultValue={state.user?.email || 'john@example.com'}
            disabled={isPending}
          />
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? 'Updating...' : 'Update Profile'}
        </button>
      </form>

      {state.message && <p className="success">{state.message}</p>}
      {state.error && <p className="error">{state.error}</p>}
    </div>
  );
}

// Button action demonstration
function ButtonActionDemo(): React.ReactElement {
  const [count, setCount] = useState(0);
  const [isPending, startTransition] = useTransition();

  /**
   * Button actions can use formAction prop directly
   * This is new in React 19
   */
  const incrementAction = async (): Promise<void> => {
    // Simulate async operation
    await new Promise((resolve) => setTimeout(resolve, 500));
    setCount((c) => c + 1);
  };

  const decrementAction = async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setCount((c) => Math.max(0, c - 1));
  };

  return (
    <div className="action-section">
      <h3>Button Actions</h3>
      <p>Buttons can have formAction props for individual actions.</p>

      <div className="counter-display">
        <span className="count">{count}</span>
      </div>

      <form>
        <div className="button-group">
          <button
            type="submit"
            formAction={() => startTransition(decrementAction)}
            disabled={isPending || count === 0}
          >
            {isPending ? '...' : '−'}
          </button>

          <button
            type="submit"
            formAction={() => startTransition(incrementAction)}
            disabled={isPending}
          >
            {isPending ? '...' : '+'}
          </button>
        </div>
      </form>
    </div>
  );
}

export function ActionsDemo(): React.ReactElement {
  return (
    <div className="demo-container">
      <h2>Actions - React 19 Core Feature</h2>
      <p className="demo-description">
        Actions are async functions that handle data mutations with automatic
        pending states, error handling, and form integration.
      </p>

      <div className="code-example">
        <h4>What Makes an Action:</h4>
        <ul>
          <li>Async function used with <code>startTransition</code></li>
          <li>Passed to form/button <code>action</code> or <code>formAction</code> prop</li>
          <li>Used with <code>useActionState</code> for state management</li>
          <li>Automatically handles pending states</li>
        </ul>
      </div>

      <SimpleActionDemo />
      <FormActionDemo />
      <ButtonActionDemo />

      <div className="code-snippet">
        <h4>Action Patterns:</h4>
        <pre>{`// 1. Simple action with useTransition
const [isPending, startTransition] = useTransition();
const action = async () => {
  startTransition(async () => {
    await updateData();
  });
};

// 2. Form action with useActionState
const [state, formAction, isPending] = useActionState(
  async (prevState, formData) => {
    const result = await submitForm(formData);
    return { ...prevState, ...result };
  },
  initialState
);
<form action={formAction}>...</form>

// 3. Button with formAction
<form>
  <button formAction={saveAction}>Save</button>
  <button formAction={deleteAction}>Delete</button>
</form>`}</pre>
      </div>
    </div>
  );
}

export default ActionsDemo;
