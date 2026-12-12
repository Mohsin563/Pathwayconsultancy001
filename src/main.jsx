import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import './base.css';
import './extra.css';

/* HashRouter keeps routes working on any static host (GitHub Pages, Netlify, Vercel) with no server config. */
createRoot(document.getElementById('root')).render(
  <React.StrictMode><HashRouter><App /></HashRouter></React.StrictMode>
);
