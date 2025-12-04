import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Import CSS for Vite build

// Use a unique ID to avoid conflicts in WordPress
const rootId = 'softhive-calendar-root';
const rootElement = document.getElementById(rootId);

// Only render if the element exists (prevents errors on WP pages without the shortcode)
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  // Silent failure is preferred in production WP environments
}