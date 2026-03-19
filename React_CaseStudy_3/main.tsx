/**
 * Main Entry Point
 * Renders the Medix Patient Portal application
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRouter from './rc3';

// Get root element
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

// Create root and render app
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);
