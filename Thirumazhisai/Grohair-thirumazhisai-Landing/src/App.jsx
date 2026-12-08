import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GrohairLanding from './components/GrohairLanding';
import ThankYou from './components/ThankYou';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsAndConditions from './components/TermsAndConditions';
import RefundCancellationPolicy from './components/RefundCancellationPolicy';
import CookiePolicy from './components/CookiePolicy';
import CookieConsent from './components/CookieConsent';
import ScrollManager from './components/ScrollManager';
import { NAV_SECTIONS } from './components/Header/navSections';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <ScrollManager />
        <Routes>
          <Route path="/" element={<GrohairLanding />} />
          {NAV_SECTIONS.map((section) => (
            <Route key={section.id} path={`/${section.id}`} element={<GrohairLanding />} />
          ))}
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/refund-cancellation-policy" element={<RefundCancellationPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CookieConsent />
      </div>
    </Router>
  );
}

export default App;
