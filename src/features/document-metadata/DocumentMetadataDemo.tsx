/**
 * Document Metadata Demo - React 19 Feature
 *
 * React 19 introduces native support for document metadata elements:
 * - <title>, <meta>, and <link> tags can now be rendered in components
 * - They automatically hoist to the <head> section
 * - Supports deduplication and proper ordering
 *
 * This eliminates the need for third-party libraries like react-helmet
 */

import { useState } from 'react';

interface PageMetadataProps {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

/**
 * PageMetadata component that renders document head elements
 * In React 19, these elements automatically hoist to <head>
 */
function PageMetadata({
  title,
  description,
  keywords = [],
  ogImage,
  canonicalUrl,
}: PageMetadataProps): React.ReactElement {
  return (
    <>
      {/* Title - automatically updates document title */}
      <title>{title}</title>

      {/* Meta tags - automatically added to <head> */}
      <meta name="description" content={description} />

      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}

      {/* Open Graph meta tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {ogImage && <meta property="og:image" content={ogImage} />}

      {/* Twitter Card meta tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
    </>
  );
}

// Different page sections with their own metadata
function HomePage(): React.ReactElement {
  return (
    <div className="page-section">
      <PageMetadata
        title="Home | React 19 POC"
        description="Welcome to the React 19 POC demonstration application showcasing new features."
        keywords={['React 19', 'POC', 'Demo', 'JavaScript']}
        canonicalUrl="https://example.com/"
      />
      <h3>Home Page</h3>
      <p>This page sets home-specific metadata in the document head.</p>
    </div>
  );
}

function AboutPage(): React.ReactElement {
  return (
    <div className="page-section">
      <PageMetadata
        title="About Us | React 19 POC"
        description="Learn about our team and mission in this React 19 demonstration."
        keywords={['About', 'Team', 'Mission']}
        canonicalUrl="https://example.com/about"
      />
      <h3>About Page</h3>
      <p>This page sets about-specific metadata in the document head.</p>
    </div>
  );
}

function ProductPage({ productId }: { productId: string }): React.ReactElement {
  return (
    <div className="page-section">
      <PageMetadata
        title={`Product ${productId} | React 19 POC`}
        description={`View details for product ${productId} in our catalog.`}
        keywords={['Product', 'Shop', 'Buy']}
        ogImage={`https://example.com/products/${productId}/image.jpg`}
        canonicalUrl={`https://example.com/products/${productId}`}
      />
      <h3>Product {productId}</h3>
      <p>Dynamic metadata based on product ID.</p>
    </div>
  );
}

// Stylesheet management demo
function StylesheetDemo(): React.ReactElement {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <div className="stylesheet-section">
      <h3>Stylesheet Management</h3>
      <p>
        React 19 supports <code>precedence</code> prop for stylesheet ordering.
      </p>

      {/* Stylesheets with precedence - React 19 orders them automatically */}
      <link
        rel="stylesheet"
        href={`/themes/${theme}.css`}
        precedence="theme"
      />

      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
      </button>

      <div className="code-note">
        <strong>Note:</strong> The <code>precedence</code> prop ensures stylesheets
        load in the correct order, preventing flash of unstyled content.
      </div>
    </div>
  );
}

// Async script demo
function AsyncScriptDemo(): React.ReactElement {
  return (
    <div className="script-section">
      <h3>Async Script Support</h3>
      <p>Async scripts can be rendered anywhere and are automatically deduplicated.</p>

      {/* Async scripts - deduplicated automatically */}
      <script async src="https://example.com/analytics.js" />

      <div className="code-example">
        <pre>{`// Render async scripts anywhere - they deduplicate!
function Analytics() {
  return <script async src="/analytics.js" />;
}

// Even if used in multiple components,
// the script only loads once`}</pre>
      </div>
    </div>
  );
}

export function DocumentMetadataDemo(): React.ReactElement {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'product'>('home');
  const [productId, setProductId] = useState('123');

  return (
    <div className="demo-container">
      <h2>Document Metadata - React 19 Feature</h2>
      <p className="demo-description">
        React 19 natively supports <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>,
        and <code>&lt;link&gt;</code> elements that automatically hoist to the document head.
      </p>

      <div className="code-example">
        <h4>Key Features:</h4>
        <ul>
          <li>No third-party libraries needed (no react-helmet)</li>
          <li>Automatic hoisting to <code>&lt;head&gt;</code></li>
          <li>Proper deduplication</li>
          <li>Stylesheet ordering with <code>precedence</code></li>
          <li>Async script deduplication</li>
        </ul>
      </div>

      <div className="page-navigation">
        <h3>Page Navigation (Changes Metadata)</h3>
        <div className="nav-buttons">
          <button
            className={currentPage === 'home' ? 'active' : ''}
            onClick={() => setCurrentPage('home')}
          >
            Home
          </button>
          <button
            className={currentPage === 'about' ? 'active' : ''}
            onClick={() => setCurrentPage('about')}
          >
            About
          </button>
          <button
            className={currentPage === 'product' ? 'active' : ''}
            onClick={() => setCurrentPage('product')}
          >
            Product
          </button>
        </div>

        {currentPage === 'product' && (
          <div className="product-selector">
            <label>
              Product ID:
              <input
                type="text"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              />
            </label>
          </div>
        )}
      </div>

      <div className="current-page">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'product' && <ProductPage productId={productId} />}

        <p className="hint">
          <strong>Check your browser tab</strong> - the title changes based on the current page!
        </p>
      </div>

      <StylesheetDemo />
      <AsyncScriptDemo />

      <div className="code-snippet">
        <h4>Usage:</h4>
        <pre>{`// Metadata in any component - hoists automatically
function ProductPage({ product }) {
  return (
    <>
      <title>{product.name} | My Store</title>
      <meta name="description" content={product.description} />
      <meta property="og:image" content={product.image} />
      <link rel="canonical" href={\`/products/\${product.id}\`} />

      <div className="product">
        <h1>{product.name}</h1>
        {/* ... */}
      </div>
    </>
  );
}`}</pre>
      </div>

      <div className="code-snippet">
        <h4>Stylesheet with Precedence:</h4>
        <pre>{`// Stylesheets automatically ordered by precedence
<link rel="stylesheet" href="/base.css" precedence="default" />
<link rel="stylesheet" href="/theme.css" precedence="high" />
<link rel="stylesheet" href="/component.css" precedence="low" />

// Order in DOM: low → default → high`}</pre>
      </div>
    </div>
  );
}

export default DocumentMetadataDemo;
