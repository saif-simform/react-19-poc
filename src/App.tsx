/**
 * React 19 POC - Main Application
 *
 * This application demonstrates React 19's new features and best practices.
 */

import { useState, version } from 'react';
import { Navigation } from './components/common/Navigation';

// Core Features
import { ActionsDemo } from './features/actions';
import {
  UseActionStateDemo,
  UseOptimisticDemo,
  UseDemo,
  UseFormStatusDemo,
  UseDeferredValueDemo,
} from './features/hooks';
import { FormsDemo } from './features/forms';
import { DocumentMetadataDemo } from './features/document-metadata';

// Optimizations
import {
  RefImprovementsDemo,
  ContextImprovementsDemo,
  ResourcePreloadingDemo,
  ErrorHandlingDemo,
} from './features/optimizations';

import './styles/main.css';

type FeatureId =
  | 'actions'
  | 'useActionState'
  | 'useOptimistic'
  | 'use'
  | 'useFormStatus'
  | 'useDeferredValue'
  | 'forms'
  | 'metadata'
  | 'refs'
  | 'context'
  | 'preloading'
  | 'errors';

function App(): React.ReactElement {
  const [currentFeature, setCurrentFeature] = useState<FeatureId>('actions');

  const renderFeature = (): React.ReactElement => {
    switch (currentFeature) {
      case 'actions':
        return <ActionsDemo />;
      case 'useActionState':
        return <UseActionStateDemo />;
      case 'useOptimistic':
        return <UseOptimisticDemo />;
      case 'use':
        return <UseDemo />;
      case 'useFormStatus':
        return <UseFormStatusDemo />;
      case 'useDeferredValue':
        return <UseDeferredValueDemo />;
      case 'forms':
        return <FormsDemo />;
      case 'metadata':
        return <DocumentMetadataDemo />;
      case 'refs':
        return <RefImprovementsDemo />;
      case 'context':
        return <ContextImprovementsDemo />;
      case 'preloading':
        return <ResourcePreloadingDemo />;
      case 'errors':
        return <ErrorHandlingDemo />;
      default:
        return <ActionsDemo />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>React 19 POC</h1>
        <p className="subtitle">
          Exploring New Features, Optimizations & Best Practices
        </p>
        <div className="version-badge">
          React {version}
        </div>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <Navigation
            currentFeature={currentFeature}
            onNavigate={(feature) => setCurrentFeature(feature as FeatureId)}
          />
        </aside>

        <main className="main-content">
          {renderFeature()}
        </main>
      </div>

      <footer className="app-footer">
        <p>
          React 19 POC - Built with Vite + TypeScript |{' '}
          <a
            href="https://react.dev/blog/2024/12/05/react-19"
            target="_blank"
            rel="noopener noreferrer"
          >
            Official React 19 Documentation
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
