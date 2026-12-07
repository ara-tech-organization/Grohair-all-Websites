import React from 'react';
import { Routes, Route } from 'react-router-dom';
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
      </Routes>
      <CookieConsent />
    </div>
  );
}

export default App;
