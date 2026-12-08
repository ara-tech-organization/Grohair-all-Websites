import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import GrohairLanding from "./components/GrohairLanding";
import "./App.css";

const ThankYou = lazy(() => import("./components/ThankYou"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));

function App() {
  return (
    <Router basename="/hairtreatment">
      <div className="App">
        <Suspense
          fallback={
            <div className="routeLoader" role="status" aria-label="Loading">
              <div className="routeLoaderSpinner" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<GrohairLanding />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
