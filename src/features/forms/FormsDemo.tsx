/**
 * Enhanced Forms Demo - React 19 Feature
 *
 * React 19 introduces significant improvements to form handling:
 * - Native form actions with async support
 * - Automatic form reset after successful submission
 * - Progressive enhancement support
 * - Integration with new hooks (useActionState, useFormStatus)
 */

import { useActionState, useRef, useEffect } from 'react';
import { useFormStatus } from 'react-dom';

// Types for our form demos
interface ContactFormState {
  status: 'idle' | 'success' | 'error';
  message: string | null;
  submittedData: Record<string, string> | null;
}

interface MultiStepFormState {
  step: number;
  data: Record<string, string>;
  error: string | null;
  completed: boolean;
}

// Reusable form components using useFormStatus
function FormField({
  name,
  label,
  type = 'text',
  required = false,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}): React.ReactElement {
  const { pending } = useFormStatus();

  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        required={required}
        disabled={pending}
        placeholder={placeholder}
        aria-describedby={`${name}-hint`}
      />
    </div>
  );
}

function SubmitButton({ children }: { children: React.ReactNode }): React.ReactElement {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className="submit-button">
      {pending ? (
        <span className="button-loading">
          <span className="spinner" />
          Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );
}

function FormStatus(): React.ReactElement {
  const { pending, data } = useFormStatus();

  if (!pending) return <></>;

  const formEntries = data ? Array.from(data.entries()) : [];

  return (
    <div className="form-status">
      <p>Submitting form...</p>
      {formEntries.length > 0 && (
        <small>Fields: {formEntries.map(([key]) => key).join(', ')}</small>
      )}
    </div>
  );
}

// Contact form action
async function contactFormAction(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  // Validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return {
      status: 'error',
      message: 'All fields are required',
      submittedData: null,
    };
  }

  // Simulate random failure for demo
  if (Math.random() < 0.15) {
    return {
      status: 'error',
      message: 'Server error. Please try again.',
      submittedData: null,
    };
  }

  // Success - form will auto-reset
  return {
    status: 'success',
    message: `Thank you ${name}! Your message has been sent.`,
    submittedData: { name, email, message },
  };
}

function ContactFormDemo(): React.ReactElement {
  const [state, formAction] = useActionState(contactFormAction, {
    status: 'idle',
    message: null,
    submittedData: null,
  });

  return (
    <div className="form-demo-section">
      <h3>Contact Form with Auto-Reset</h3>
      <p>Form automatically resets on successful submission (React 19 feature).</p>

      <form action={formAction} className="contact-form">
        <FormStatus />

        <FormField
          name="name"
          label="Your Name"
          required
          placeholder="John Doe"
        />

        <FormField
          name="email"
          label="Email Address"
          type="email"
          required
          placeholder="john@example.com"
        />

        <div className="form-field">
          <label htmlFor="message">
            Message<span className="required">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Your message..."
          />
        </div>

        <SubmitButton>Send Message</SubmitButton>
      </form>

      {state.message && (
        <div className={`form-message ${state.status}`}>
          {state.message}
        </div>
      )}

      {state.submittedData && (
        <div className="submitted-data">
          <h4>Submitted Data:</h4>
          <pre>{JSON.stringify(state.submittedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

// Multi-step form action
async function multiStepFormAction(
  prevState: MultiStepFormState,
  formData: FormData
): Promise<MultiStepFormState> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const action = formData.get('action') as string;

  if (action === 'next') {
    const newData: Record<string, string> = { ...prevState.data };

    // Collect current step's data
    formData.forEach((value, key) => {
      if (key !== 'action' && typeof value === 'string') {
        newData[key] = value;
      }
    });

    const nextStep = prevState.step + 1;

    if (nextStep > 3) {
      // Final submission
      return {
        ...prevState,
        data: newData,
        completed: true,
        error: null,
      };
    }

    return {
      ...prevState,
      step: nextStep,
      data: newData,
      error: null,
    };
  }

  if (action === 'prev') {
    return {
      ...prevState,
      step: Math.max(1, prevState.step - 1),
      error: null,
    };
  }

  if (action === 'reset') {
    return {
      step: 1,
      data: {},
      error: null,
      completed: false,
    };
  }

  return prevState;
}

function MultiStepFormDemo(): React.ReactElement {
  const [state, formAction, isPending] = useActionState(multiStepFormAction, {
    step: 1,
    data: {},
    error: null,
    completed: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // Reset form fields when step changes
    formRef.current?.reset();
  }, [state.step]);

  if (state.completed) {
    return (
      <div className="form-demo-section">
        <h3>Multi-Step Form</h3>
        <div className="completion-message">
          <h4>Registration Complete!</h4>
          <pre>{JSON.stringify(state.data, null, 2)}</pre>
          <form action={formAction}>
            <input type="hidden" name="action" value="reset" />
            <button type="submit">Start Over</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="form-demo-section">
      <h3>Multi-Step Form</h3>
      <p>Demonstrating form state management across multiple steps.</p>

      <div className="step-indicator">
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={`step ${state.step === step ? 'active' : ''} ${
              state.step > step ? 'completed' : ''
            }`}
          >
            {step}
          </div>
        ))}
      </div>

      <form ref={formRef} action={formAction} className="multi-step-form">
        {state.step === 1 && (
          <div className="step-content">
            <h4>Step 1: Personal Information</h4>
            <FormField
              name="firstName"
              label="First Name"
              required
              placeholder="John"
            />
            <FormField
              name="lastName"
              label="Last Name"
              required
              placeholder="Doe"
            />
          </div>
        )}

        {state.step === 2 && (
          <div className="step-content">
            <h4>Step 2: Contact Details</h4>
            <FormField
              name="email"
              label="Email"
              type="email"
              required
              placeholder="john@example.com"
            />
            <FormField
              name="phone"
              label="Phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
        )}

        {state.step === 3 && (
          <div className="step-content">
            <h4>Step 3: Preferences</h4>
            <div className="form-field">
              <label htmlFor="plan">Select Plan</label>
              <select id="plan" name="plan" required>
                <option value="">Choose...</option>
                <option value="basic">Basic</option>
                <option value="pro">Professional</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
            <div className="form-field checkbox-field">
              <label>
                <input type="checkbox" name="newsletter" value="yes" />
                Subscribe to newsletter
              </label>
            </div>
          </div>
        )}

        <div className="form-navigation">
          {state.step > 1 && (
            <button
              type="submit"
              name="action"
              value="prev"
              disabled={isPending}
              className="nav-button prev"
            >
              ← Previous
            </button>
          )}

          <button
            type="submit"
            name="action"
            value="next"
            disabled={isPending}
            className="nav-button next"
          >
            {isPending
              ? 'Processing...'
              : state.step === 3
              ? 'Complete'
              : 'Next →'}
          </button>
        </div>
      </form>
    </div>
  );
}

export function FormsDemo(): React.ReactElement {
  return (
    <div className="demo-container">
      <h2>Enhanced Forms - React 19 Feature</h2>
      <p className="demo-description">
        React 19 revolutionizes form handling with native action support,
        automatic reset, and seamless integration with new hooks.
      </p>

      <div className="code-example">
        <h4>Key Form Enhancements:</h4>
        <ul>
          <li>Pass async functions to <code>action</code> prop</li>
          <li>Automatic form reset on successful action</li>
          <li>Native <code>formAction</code> on buttons</li>
          <li>Progressive enhancement by default</li>
          <li>Integration with <code>useFormStatus</code></li>
        </ul>
      </div>

      <ContactFormDemo />
      <MultiStepFormDemo />

      <div className="code-snippet">
        <h4>Form Action Pattern:</h4>
        <pre>{`// Define action function
async function submitAction(prevState, formData) {
  const result = await submitToServer(formData);
  return { success: result.ok, message: result.message };
}

// Use with useActionState
const [state, action, isPending] = useActionState(
  submitAction,
  { success: false, message: null }
);

// Pass to form - auto-resets on success!
<form action={action}>
  <input name="email" required />
  <button disabled={isPending}>
    {isPending ? 'Submitting...' : 'Submit'}
  </button>
</form>`}</pre>
      </div>
    </div>
  );
}

export default FormsDemo;
