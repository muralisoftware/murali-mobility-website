import { useState, useEffect } from 'react';
import '../styles/Navbar.css';

const NAV_LINKS = [
  { label: 'Services',   href: '#features' },
  { label: 'How to Book', href: '#how-it-works' },
  { label: 'Mobile App',   href: '#platform' },
  { label: 'Tariffs & Prices',    href: '#pricing' },
  { label: 'Reviews', href: '#testimonials' },
];

export default function Navbar({ currentView = 'home', setView = () => {} }) {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active, setActive]       = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    if (currentView !== 'home') {
      setView('home');
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActive(href);
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container">
        <div className="navbar-inner">

          {/* Brand */}
          <a className="navbar-brand" href="#" onClick={(e) => { e.preventDefault(); setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <img src="/logo.png" alt="Murali Mobility" style={{ height: '40px', width: 'auto', borderRadius: '6px', objectFit: 'contain' }} />
            <div className="navbar-wordmark">
              <div className="navbar-wordmark-title">Murali Mobility</div>
              <div className="navbar-wordmark-sub">Tourist & Cab Services</div>
            </div>
          </a>

          {/* Links */}
          <ul className="navbar-links" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={active === href ? 'active' : ''}
                  onClick={(e) => scrollTo(e, href)}
                  id={`nav-${label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="navbar-cta">
            <a href="#platform" className="btn btn-outline" id="nav-login-btn" onClick={(e) => scrollTo(e, '#platform')}>
              Download App
            </a>
            <a href="#pricing" className="btn btn-primary" id="nav-getstarted-btn" onClick={(e) => scrollTo(e, '#pricing')}>
              Book Tariff
            </a>
            <button
              className="navbar-mobile-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              id="nav-mobile-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <ul className="navbar-mobile-menu" style={{
            listStyle: 'none',
            padding: '1rem 0',
            borderTop: '1px solid var(--clr-border)',
            marginTop: '0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
          }}>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => scrollTo(e, href)}
                  style={{
                    display: 'block',
                    padding: '0.65rem 1rem',
                    color: 'var(--clr-text-muted)',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    borderRadius: 'var(--radius-sm)',
                    transition: 'var(--transition-fast)',
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
            <li style={{ paddingTop: '0.5rem' }}>
              <a href="#pricing" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={(e) => scrollTo(e, '#pricing')}>
                Get Started
              </a>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}
