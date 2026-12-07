import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import GrohairLanding from "./components/GrohairLanding";
import "./App.css";

const ThankYou = lazy(() => import("./components/ThankYou"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));

function App() {
  return (
    <Router basename="/hairtreatment">
      <div className="App">
        <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
          <Routes>
            <Route path="/" element={<GrohairLanding />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
