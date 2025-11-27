/**
 * useActionState Demo - React 19 Feature
 *
 * useActionState is a new hook that wraps an async action and provides:
 * - The action result/state
 * - A pending indicator
 * - A submit function
 *
 * This replaces the need for manual useState + useTransition combinations
 */

import { useActionState } from 'react';
import { submitFormData } from '../../utils/api';

interface FormState {
  message: string | null;
  success: boolean;
}

const initialState: FormState = {
  message: null,
  success: false,
};

/**
 * Action function that handles form submission
 * First parameter is the previous state, second is form data
 */
async function submitAction(
  _previousState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = await submitFormData(formData);

  return {
    message: result.message,
    success: result.success,
  };
}

export function UseActionStateDemo(): React.ReactElement {
  /**
   * useActionState returns:
   * - state: current state (result of last action)
   * - formAction: function to pass to form action prop
   * - isPending: boolean indicating if action is in progress
   */
  const [state, formAction, isPending] = useActionState(submitAction, initialState);

  return (
    <div className="demo-container">
      <h2>useActionState Hook Demo</h2>
      <p className="demo-description">
        The <code>useActionState</code> hook simplifies handling async form submissions
        by managing state, pending status, and form reset automatically.
      </p>

      <div className="code-example">
        <h4>Key Features:</h4>
        <ul>
          <li>Automatic pending state management</li>
          <li>Previous state access in action function</li>
          <li>Form auto-reset on successful submission</li>
          <li>Progressive enhancement ready</li>
        </ul>
      </div>

      <form action={formAction} className="demo-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            disabled={isPending}
            placeholder="Enter your name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            disabled={isPending}
            placeholder="Enter your email"
          />
        </div>

        <button type="submit" disabled={isPending} className="submit-btn">
          {isPending ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      {state.message && (
        <div className={`message ${state.success ? 'success' : 'error'}`}>
          {state.message}
        </div>
      )}

      <div className="code-snippet">
        <h4>Usage:</h4>
        <pre>{`const [state, formAction, isPending] = useActionState(
  async (prevState, formData) => {
    const result = await submitData(formData);
    return { success: result.ok, message: result.message };
  },
  initialState
);

<form action={formAction}>
  <input name="email" disabled={isPending} />
  <button disabled={isPending}>
    {isPending ? 'Submitting...' : 'Submit'}
  </button>
</form>`}</pre>
      </div>
    </div>
  );
}

export default UseActionStateDemo;
