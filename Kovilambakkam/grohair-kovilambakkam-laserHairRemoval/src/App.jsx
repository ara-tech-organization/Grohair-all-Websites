import React from 'react';
import { Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';
import heroImg from './assets/hero.jpeg';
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
      <Hero image={heroImg} />
      <WhyChoose />
      <Results />
      <HowItWorks />
      <Testimonials />
      <Tour />
    </main>
  </>
);

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Handle smooth scroll when navigating within the home page
  // or when coming from another page with a hash
  React.useEffect(() => {
    if (isHome && location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location, isHome]);

  const handleBookClick = () => {
    if (!isHome) {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-wrapper">
      <header className="main-header">
        <div className="container header-container">
          <Link to="/" className="header-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src={logo} alt="Grohair & Gloskin Logo" className="logo-img" />
          </Link>
          <nav className="desktop-nav">
            <Link to="/#about">About</Link>
            <Link to="/#how-it-works">How It Works</Link>
            <Link to="/#results">Results</Link>
            <Link to="/#testimonials">Testimonials</Link>
            <Link to="/#tour">Clinic Tour</Link>
          </nav>
          <div className="header-actions">
            <a href="tel:+917599256789" className="nav-call-btn">
              <PhoneCall size={18} />
              <span>75992 56789</span>
            </a>
            <button 
              className="nav-cta-btn"
              onClick={handleBookClick}
            >
              Book Appointment
            </button>
          </div>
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

