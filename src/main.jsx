import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { Analytics } from '@vercel/analytics/react';
import { startLens } from './lib/liquidGlassLens.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    {/* Vercel Web Analytics: cookieless page-view counts (see the privacy notice) */}
    <Analytics />
  </React.StrictMode>
);

// Liquid Glass rim refraction (Chromium only; elsewhere the glass stays frosted)
startLens();
