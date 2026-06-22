import { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import TermsOfService from './components/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy';
import CookiePolicy from './components/CookiePolicy';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    // Scroll to top when view changes
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView]);

  return (
    <>
      <Navbar currentView={currentView} setView={setCurrentView} />
      {currentView === 'home' && (
        <main id="main-content">
          <Hero />
          <Features />
          <HowItWorks />
          <Pricing />
          <Testimonials />
          <CTASection />
        </main>
      )}
      {currentView === 'tos' && (
        <main id="main-content">
          <TermsOfService goHome={() => setCurrentView('home')} />
        </main>
      )}
      {currentView === 'privacy' && (
        <main id="main-content">
          <PrivacyPolicy goHome={() => setCurrentView('home')} />
        </main>
      )}
      {currentView === 'cookies' && (
        <main id="main-content">
          <CookiePolicy goHome={() => setCurrentView('home')} />
        </main>
      )}
      <Footer setView={setCurrentView} />
    </>
  );
}
