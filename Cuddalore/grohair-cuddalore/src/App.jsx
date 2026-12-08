import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import GrohairLanding from './components/GrohairLanding';
import ThankYou from './components/ThankYou/ThankYou';
import CookieConsent from './components/CookieConsent';
import './App.css';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<GrohairLanding />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CookieConsent />
    </div>
  );
}

export default App;
