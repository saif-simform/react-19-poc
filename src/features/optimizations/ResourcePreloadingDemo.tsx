/**
 * Resource Preloading Demo - React 19 Feature
 *
 * React 19 introduces new APIs for optimizing resource loading:
 *
 * - prefetchDNS(): Prefetch DNS for a domain
 * - preconnect(): Establish early connection to a server
 * - preload(): Preload a resource (script, style, font, image)
 * - preinit(): Initialize a script or stylesheet
 *
 * These APIs help improve page load performance by loading resources earlier.
 */

import { useState, useEffect } from 'react';
import {
  prefetchDNS,
  preconnect,
  preload,
  preinit,
} from 'react-dom';

// Demo component showing resource preloading
function ResourcePreloadingExample(): React.ReactElement {
  const [preloadedResources, setPreloadedResources] = useState<string[]>([]);

  const addLog = (message: string): void => {
    setPreloadedResources((prev) => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // Example: Preload resources when component mounts
  useEffect(() => {
    // Prefetch DNS for external domains
    prefetchDNS('https://api.example.com');
    addLog('DNS prefetched for api.example.com');

    // Preconnect to establish early connection
    preconnect('https://cdn.example.com', { crossOrigin: 'anonymous' });
    addLog('Preconnected to cdn.example.com');
  }, []);

  const handlePreloadFont = (): void => {
    // Preload a font file
    preload('/fonts/custom-font.woff2', {
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous',
    });
    addLog('Font preloaded: custom-font.woff2');
  };

  const handlePreloadImage = (): void => {
    // Preload an image
    preload('/images/hero-banner.jpg', { as: 'image' });
    addLog('Image preloaded: hero-banner.jpg');
  };

  const handlePreloadScript = (): void => {
    // Preload a script
    preload('/scripts/analytics.js', { as: 'script' });
    addLog('Script preloaded: analytics.js');
  };

  const handlePreloadStylesheet = (): void => {
    // Preload a stylesheet
    preload('/styles/theme.css', { as: 'style' });
    addLog('Stylesheet preloaded: theme.css');
  };

  const handlePreinitScript = (): void => {
    // Preinit loads AND executes the script
    preinit('/scripts/init.js', { as: 'script' });
    addLog('Script preinitialized (loaded & executed): init.js');
  };

  const handlePreinitStylesheet = (): void => {
    // Preinit loads AND applies the stylesheet
    preinit('/styles/critical.css', {
      as: 'style',
      precedence: 'high',
    });
    addLog('Stylesheet preinitialized (loaded & applied): critical.css');
  };

  return (
    <div className="preload-section">
      <h3>Resource Preloading Actions</h3>
      <p>Click buttons to trigger different preloading strategies.</p>

      <div className="preload-buttons">
        <div className="button-group">
          <h4>preload()</h4>
          <button onClick={handlePreloadFont}>Preload Font</button>
          <button onClick={handlePreloadImage}>Preload Image</button>
          <button onClick={handlePreloadScript}>Preload Script</button>
          <button onClick={handlePreloadStylesheet}>Preload Stylesheet</button>
        </div>

        <div className="button-group">
          <h4>preinit()</h4>
          <button onClick={handlePreinitScript}>Preinit Script</button>
          <button onClick={handlePreinitStylesheet}>Preinit Stylesheet</button>
        </div>
      </div>

      <div className="preload-log">
        <h4>Preloading Log:</h4>
        <div className="log-entries">
          {preloadedResources.length === 0 ? (
            <p>No resources preloaded yet.</p>
          ) : (
            preloadedResources.map((log, i) => (
              <div key={i} className="log-entry">{log}</div>
            ))
          )}
        </div>
        <button
          className="clear-btn"
          onClick={() => setPreloadedResources([])}
        >
          Clear Log
        </button>
      </div>
    </div>
  );
}

// Practical example: Route-based preloading
function RoutePreloadingExample(): React.ReactElement {
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);

  const routes = [
    { path: '/dashboard', resources: ['/scripts/dashboard.js', '/styles/dashboard.css'] },
    { path: '/profile', resources: ['/scripts/profile.js', '/images/avatar-placeholder.png'] },
    { path: '/settings', resources: ['/scripts/settings.js', '/styles/settings.css'] },
  ];

  const handleRouteHover = (routePath: string): void => {
    const route = routes.find((r) => r.path === routePath);
    if (route) {
      // Preload resources when user hovers over navigation
      route.resources.forEach((resource) => {
        const type = resource.endsWith('.js')
          ? 'script'
          : resource.endsWith('.css')
          ? 'style'
          : 'image';
        preload(resource, { as: type });
      });
      setHoveredRoute(routePath);
    }
  };

  return (
    <div className="route-preload-section">
      <h3>Route-Based Preloading</h3>
      <p>Hover over navigation items to preload route resources.</p>

      <nav className="demo-nav">
        {routes.map((route) => (
          <a
            key={route.path}
            href={route.path}
            onMouseEnter={() => handleRouteHover(route.path)}
            onMouseLeave={() => setHoveredRoute(null)}
            onClick={(e) => e.preventDefault()}
            className={hoveredRoute === route.path ? 'hovered' : ''}
          >
            {route.path.slice(1).charAt(0).toUpperCase() + route.path.slice(2)}
          </a>
        ))}
      </nav>

      {hoveredRoute && (
        <div className="preload-info">
          <p>
            <strong>Preloading resources for {hoveredRoute}:</strong>
          </p>
          <ul>
            {routes
              .find((r) => r.path === hoveredRoute)
              ?.resources.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

export function ResourcePreloadingDemo(): React.ReactElement {
  return (
    <div className="demo-container">
      <h2>Resource Preloading - React 19 Feature</h2>
      <p className="demo-description">
        React 19 provides new APIs for optimizing resource loading, giving you
        fine-grained control over when and how resources are fetched.
      </p>

      <div className="code-example">
        <h4>Available APIs:</h4>
        <ul>
          <li><code>prefetchDNS(href)</code> - DNS lookup ahead of time</li>
          <li><code>preconnect(href, options?)</code> - Early server connection</li>
          <li><code>preload(href, options)</code> - Load resource without executing</li>
          <li><code>preinit(href, options)</code> - Load AND execute/apply resource</li>
        </ul>
      </div>

      <ResourcePreloadingExample />
      <RoutePreloadingExample />

      <div className="code-snippet">
        <h4>Usage Examples:</h4>
        <pre>{`import { prefetchDNS, preconnect, preload, preinit } from 'react-dom';

// DNS prefetch for external API
prefetchDNS('https://api.example.com');

// Establish connection early
preconnect('https://cdn.example.com', { crossOrigin: 'anonymous' });

// Preload resources (download but don't execute)
preload('/fonts/roboto.woff2', {
  as: 'font',
  type: 'font/woff2',
  crossOrigin: 'anonymous'
});

// Preinit (download AND execute/apply)
preinit('/scripts/analytics.js', { as: 'script' });
preinit('/styles/critical.css', {
  as: 'style',
  precedence: 'high'  // Controls stylesheet ordering
});`}</pre>
      </div>

      <div className="code-snippet">
        <h4>Practical Pattern - Route Preloading:</h4>
        <pre>{`function Navigation() {
  const preloadRoute = (route) => {
    // Preload on hover for instant navigation
    preload(\`/scripts/\${route}.js\`, { as: 'script' });
    preload(\`/styles/\${route}.css\`, { as: 'style' });
  };

  return (
    <nav>
      <Link
        to="/dashboard"
        onMouseEnter={() => preloadRoute('dashboard')}
      >
        Dashboard
      </Link>
    </nav>
  );
}`}</pre>
      </div>

      <div className="best-practices">
        <h4>Best Practices:</h4>
        <ul>
          <li>Use <code>prefetchDNS</code> for third-party domains you'll use</li>
          <li>Use <code>preconnect</code> for critical external resources</li>
          <li>Use <code>preload</code> for resources needed soon but not immediately</li>
          <li>Use <code>preinit</code> for critical above-the-fold resources</li>
          <li>Preload on user intent (hover, focus) for perceived performance</li>
          <li>Don't over-preload - it can hurt performance</li>
        </ul>
      </div>
    </div>
  );
}

export default ResourcePreloadingDemo;
