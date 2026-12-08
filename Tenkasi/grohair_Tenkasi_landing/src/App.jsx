import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout.jsx";
import Loader from "./components/Layout/Loader.jsx";
import Home from "./pages/Home.jsx";

// Home ships in the main bundle — it is the landing page and must paint
// immediately. Every other route is split into its own chunk, downloaded only
// when a visitor actually navigates there.
const AboutUs = lazy(() => import("./pages/AboutUs.jsx"));
const Treatments = lazy(() => import("./pages/Treatments.jsx"));
const Faq = lazy(() => import("./pages/Faq.jsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.jsx"));
const MedicalDisclaimer = lazy(() => import("./pages/MedicalDisclaimer.jsx"));
const ResultsDisclaimer = lazy(() => import("./pages/ResultsDisclaimer.jsx"));
const TermsConditions = lazy(() => import("./pages/TermsConditions.jsx"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy.jsx"));
const ThankYou = lazy(() => import("./pages/ThankYou.jsx"));

// Every route renders inside Layout, so the header and footer are shared.
export default function App() {
  return (
    // basename follows Vite's base, which is "/" — the site is served at the
    // root of form.adgrohairgloskintenkasi.in, not under a project subpath.
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          {/* Suspense sits inside Layout, so the header and footer stay put
              while a route chunk loads — only the body shows the loader. */}
          <Route
            path="/about-us"
            element={
              <Suspense fallback={<Loader />}>
                <AboutUs />
              </Suspense>
            }
          />
          <Route
            path="/treatments"
            element={
              <Suspense fallback={<Loader />}>
                <Treatments />
              </Suspense>
            }
          />
          <Route
            path="/faq"
            element={
              <Suspense fallback={<Loader />}>
                <Faq />
              </Suspense>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <Suspense fallback={<Loader />}>
                <PrivacyPolicy />
              </Suspense>
            }
          />
          <Route
            path="/medical-disclaimer"
            element={
              <Suspense fallback={<Loader />}>
                <MedicalDisclaimer />
              </Suspense>
            }
          />
          <Route
            path="/results-may-vary"
            element={
              <Suspense fallback={<Loader />}>
                <ResultsDisclaimer />
              </Suspense>
            }
          />
          <Route
            path="/terms-and-conditions"
            element={
              <Suspense fallback={<Loader />}>
                <TermsConditions />
              </Suspense>
            }
          />
          <Route
            path="/refund-policy"
            element={
              <Suspense fallback={<Loader />}>
                <RefundPolicy />
              </Suspense>
            }
          />

          {/* Appointment.jsx navigates here after a successful booking. */}
          <Route
            path="/thankyou"
            element={
              <Suspense fallback={<Loader />}>
                <ThankYou />
              </Suspense>
            }
          />
          <Route
            path="/thankyou/"
            element={
              <Suspense fallback={<Loader />}>
                <ThankYou />
              </Suspense>
            }
          />

          {/* Old slugs, kept so existing links and any indexed URLs still land. */}
          <Route path="/results-disclaimer" element={<Navigate to="/results-may-vary" replace />} />
          <Route path="/terms-conditions" element={<Navigate to="/terms-and-conditions" replace />} />

          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
