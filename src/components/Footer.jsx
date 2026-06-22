import '../styles/PricingFooter.css';

const FOOTER_COLS = [
  {
    title: 'Services',
    links: [
      { label: 'Call Taxi Booking', href: '#pricing' },
      { label: 'Outstation Booking', href: '#pricing' },
      { label: 'Tourist Booking',   href: '#pricing' },
      { label: 'Our Cabs & Fleet', href: '#features' },
      { label: 'Safety Guidelines', href: '#' },
    ],
  },
  {
    title: 'Destinations',
    links: [
      { label: 'Chennai Packages', href: '#' },
      { label: 'Ooty & Kodaikanal', href: '#' },
      { label: 'Madurai Temples',  href: '#' },
      { label: 'Pondicherry Tours', href: '#' },
      { label: 'Bengaluru Airport', href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Helpline & Chat',  href: '#' },
      { label: 'Book Tariff',      href: '#pricing' },
      { label: 'Privacy Policy',   href: '#' },
      { label: 'Refund Terms',     href: '#' },
      { label: 'Partner with Us',  href: '#' },
    ],
  },
];

export default function Footer({ setView = () => {} }) {
  const handleLinkClick = (e, href, label) => {
    if (label === 'Privacy Policy') {
      e.preventDefault();
      setView('privacy');
      return;
    }
    if (label === 'Terms of Service' || label === 'Refund Terms') {
      e.preventDefault();
      setView('tos');
      return;
    }
    if (label === 'Cookie Policy') {
      e.preventDefault();
      setView('cookies');
      return;
    }

    if (href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      setView('home');
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">

          {/* Brand column */}
          <div className="footer-brand">
            <a className="footer-brand-logo" href="#" onClick={(e) => { e.preventDefault(); setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <img src="/logo.png" alt="Murali Mobility" style={{ height: '38px', width: 'auto', borderRadius: '6px', objectFit: 'contain' }} />
              <span className="footer-brand-name" style={{ marginLeft: '0.75rem' }}>Murali Mobility</span>
            </a>
            <p className="footer-tagline">
              South India's premier tourist transport and passenger cab service — 
              safe journeys, clean cars, and professional drivers.
            </p>
            <div className="footer-socials" aria-label="Social media links">
              {[
                { icon: '𝕏', label: 'Twitter/X' },
                { icon: 'in', label: 'LinkedIn' },
                { icon: '📘', label: 'Facebook' },
                { icon: '📷', label: 'Instagram' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="footer-social-btn"
                  aria-label={s.label}
                  onClick={(e) => e.preventDefault()}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <ul className="footer-links" role="list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} onClick={(e) => handleLinkClick(e, link.href, link.label)}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Murali Mobility. All rights reserved. Made with ❤️ in India.
          </p>
          <div className="footer-legal-links">
            <a href="#" onClick={(e) => handleLinkClick(e, '#', 'Privacy Policy')}>Privacy Policy</a>
            <a href="#" onClick={(e) => handleLinkClick(e, '#', 'Terms of Service')}>Terms of Service</a>
            <a href="#" onClick={(e) => handleLinkClick(e, '#', 'Cookie Policy')}>Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
