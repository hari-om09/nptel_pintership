import React from 'react';
import { createRoot } from 'react-dom/client';
import TaskFlowApp from './rc4.tsx';

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <TaskFlowApp />
    </React.StrictMode>
  );
} else {
  console.error('Root element not found!');
}
