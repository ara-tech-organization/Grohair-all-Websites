import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GrohairLanding from './components/GrohairLanding';
import ThankYou from './components/ThankYou';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GrohairLanding />} />
          <Route path="/thankyou" element={<ThankYou />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
