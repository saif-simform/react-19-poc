/**
 * Navigation component for the React 19 POC
 */

interface NavigationProps {
  currentFeature: string;
  onNavigate: (feature: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  category: 'core' | 'optimization';
}

const navItems: NavItem[] = [
  // Core Updates & Features
  { id: 'actions', label: 'Actions', category: 'core' },
  { id: 'useActionState', label: 'useActionState', category: 'core' },
  { id: 'useOptimistic', label: 'useOptimistic', category: 'core' },
  { id: 'use', label: 'use() API', category: 'core' },
  { id: 'useFormStatus', label: 'useFormStatus', category: 'core' },
  { id: 'useDeferredValue', label: 'useDeferredValue', category: 'core' },
  { id: 'forms', label: 'Enhanced Forms', category: 'core' },
  { id: 'metadata', label: 'Document Metadata', category: 'core' },

  // Optimizations & Best Practices
  { id: 'refs', label: 'Ref Improvements', category: 'optimization' },
  { id: 'context', label: 'Context Improvements', category: 'optimization' },
  { id: 'preloading', label: 'Resource Preloading', category: 'optimization' },
  { id: 'errors', label: 'Error Handling', category: 'optimization' },
];

export function Navigation({ currentFeature, onNavigate }: NavigationProps): React.ReactElement {
  const coreItems = navItems.filter((item) => item.category === 'core');
  const optimizationItems = navItems.filter((item) => item.category === 'optimization');

  return (
    <nav className="main-navigation">
      <div className="nav-section">
        <h3>Core Updates & Features</h3>
        <ul>
          {coreItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-button ${currentFeature === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="nav-section">
        <h3>Optimizations & Best Practices</h3>
        <ul>
          {optimizationItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-button ${currentFeature === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
