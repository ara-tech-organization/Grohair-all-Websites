import React, { useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import heroImg from './assets/hero.png';
import Hero from './components/Hero';
import WhyChoose from './components/WhyChoose';
import Results from './components/Results';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Tour from './components/Tour';
import Footer from './components/Footer';
import ThankYou from './components/ThankYou';
import logo from './assets/logo.jpeg';
import './App.css';

const Home = () => (
  <>
    <main>
      <div id="about">
        <Hero image={heroImg} />
      </div>
      <div id="why-choose">
        <WhyChoose />
      </div>
      <Results />
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="tour">
        <Tour />
      </div>
    </main>
  </>
);

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1); // remove the #
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const handleBookClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-wrapper">
      <header className="main-header">
        <div className="container header-container">
          <div className="header-logo">
            <Link to="/">
              <img src={logo} alt="Grohair & Gloskin Logo" className="logo-img" />
            </Link>
          </div>
          <nav className="desktop-nav">
            <Link to="/#about">About Us</Link>
            <Link to="/#why-choose">Why SMP?</Link>
            <Link to="/#results">Results</Link>
            <Link to="/#how-it-works">How It Works</Link>
            <Link to="/#testimonials">Testimonials</Link>
            <Link to="/#tour">Clinic Tour</Link>
          </nav>
          <button 
            className="nav-cta-btn"
            onClick={handleBookClick}
          >
            Book Appointment
          </button>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
