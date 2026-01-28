
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Global error handler to help diagnose deployment issues
window.onerror = function(message, source, lineno, colno, error) {
  console.error("Global Error Caught:", message, "at", source, lineno, colno);
  if (rootElement && rootElement.innerHTML === '') {
    rootElement.innerHTML = `
      <div style="padding: 40px; font-family: system-ui, -apple-system, sans-serif; color: #1e293b; background: #ffffff; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;">
        <div style="background: #fee2e2; padding: 24px; border-radius: 16px; border: 1px solid #fecaca; max-width: 500px;">
          <h3 style="margin-top: 0; color: #991b1b; font-size: 20px;">Initialization Error</h3>
          <p style="font-size: 14px; line-height: 1.6; color: #475569;">The application failed to start correctly. This usually happens if the API_KEY environment variable is missing or if a network error occurred while loading dependencies.</p>
          <div style="background: #f8fafc; padding: 12px; border-radius: 8px; font-family: monospace; font-size: 12px; text-align: left; margin-top: 16px; color: #b91c1c; overflow-x: auto;">
            ${message}
          </div>
          <p style="font-size: 12px; color: #64748b; margin-top: 16px;">Please check your deployment settings and browser console.</p>
        </div>
      </div>
    `;
  }
};

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (e) {
  console.error("React Mounting Failure:", e);
}
