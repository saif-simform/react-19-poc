/**
 * useFormStatus Demo - React 19 Feature
 *
 * useFormStatus provides access to the status of a parent <form> element.
 * This is particularly useful for design system components that need to
 * know about form submission state without prop drilling.
 *
 * Important: useFormStatus must be used inside a component that is
 * rendered within a <form> element.
 */

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { submitFormData } from '../../utils/api';

interface FormState {
  message: string | null;
  success: boolean;
}

/**
 * Submit button component that uses useFormStatus
 * This component automatically knows when its parent form is submitting
 */
function SubmitButton(): React.ReactElement {
  // useFormStatus returns the status of the parent form
  const { pending, data, method } = useFormStatus();

  return (
    <div className="submit-button-wrapper">
      <button type="submit" disabled={pending} className="submit-btn">
        {pending ? (
          <>
            <span className="spinner" /> Submitting...
          </>
        ) : (
          'Submit Form'
        )}
      </button>

      {/* Debug info to show form status details */}
      <div className="form-status-debug">
        <small>
          Status: {pending ? 'Pending' : 'Idle'} |
          Method: {method || 'N/A'} |
          Has Data: {data ? 'Yes' : 'No'}
        </small>
      </div>
    </div>
  );
}

/**
 * Input component that disables itself during form submission
 */
interface FormInputProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}

function FormInput({
  name,
  label,
  type = 'text',
  placeholder,
  required = false,
}: FormInputProps): React.ReactElement {
  const { pending } = useFormStatus();

  return (
    <div className="form-group">
      <label htmlFor={name}>{label}:</label>
      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        disabled={pending}
        className={pending ? 'input-disabled' : ''}
      />
      {pending && <small className="input-hint">Form is submitting...</small>}
    </div>
  );
}

/**
 * Progress indicator that shows during form submission
 */
function FormProgress(): React.ReactElement {
  const { pending } = useFormStatus();

  if (!pending) return <></>;

  return (
    <div className="form-progress">
      <div className="progress-bar">
        <div className="progress-fill" />
      </div>
      <p>Processing your request...</p>
    </div>
  );
}

// Action for the form
async function submitAction(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = await submitFormData(formData);
  return { message: result.message, success: result.success };
}

export function UseFormStatusDemo(): React.ReactElement {
  const [state, formAction] = useActionState(submitAction, {
    message: null,
    success: false,
  });

  return (
    <div className="demo-container">
      <h2>useFormStatus Hook Demo</h2>
      <p className="demo-description">
        The <code>useFormStatus</code> hook provides form submission state to child
        components without prop drilling. Perfect for design system components!
      </p>

      <div className="code-example">
        <h4>Key Benefits:</h4>
        <ul>
          <li>No prop drilling needed for form state</li>
          <li>Access pending, data, method, and action</li>
          <li>Design system friendly</li>
          <li>Works with form actions</li>
        </ul>
      </div>

      <form action={formAction} className="demo-form">
        <FormProgress />

        <FormInput
          name="name"
          label="Full Name"
          placeholder="Enter your full name"
          required
        />

        <FormInput
          name="email"
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          required
        />

        <FormInput
          name="company"
          label="Company (Optional)"
          placeholder="Your company name"
        />

        <SubmitButton />
      </form>

      {state.message && (
        <div className={`message ${state.success ? 'success' : 'error'}`}>
          {state.message}
        </div>
      )}

      <div className="code-snippet">
        <h4>Usage:</h4>
        <pre>{`// Create a reusable submit button component
function SubmitButton() {
  const { pending, data, method, action } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}

// Use it inside any form - no props needed!
<form action={submitAction}>
  <input name="email" />
  <SubmitButton /> {/* Automatically knows form state */}
</form>`}</pre>
      </div>

      <div className="code-snippet">
        <h4>useFormStatus Return Value:</h4>
        <pre>{`const {
  pending,  // boolean - true during submission
  data,     // FormData | null - submitted form data
  method,   // string - form method (get/post)
  action,   // string | function - form action
} = useFormStatus();`}</pre>
      </div>
    </div>
  );
}

export default UseFormStatusDemo;
