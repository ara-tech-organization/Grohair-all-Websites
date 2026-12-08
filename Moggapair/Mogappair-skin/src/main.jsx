import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ThankYou from './components/ThankYou.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  window.location.pathname.split('/').filter(Boolean).pop() === 'thankyou' ? <ThankYou /> : <App />
);
