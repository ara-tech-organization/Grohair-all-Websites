import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ThankYou from './components/ThankYou.jsx';
import './index.css';

const isThankYou = /\/thankyou\/?$/i.test(window.location.pathname);

createRoot(document.getElementById('root')).render(isThankYou ? <ThankYou /> : <App />);
