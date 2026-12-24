import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { captureSource } from './lib/source.js';
import MotionProvider from './components/animations/MotionProvider.jsx';
import './styles/index.css';

captureSource();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <MotionProvider>
          <App />
        </MotionProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
