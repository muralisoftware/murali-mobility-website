import '../styles/PricingFooter.css';

export default function CTASection() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="cta-section" aria-label="Call to action">
      <div className="container">
        <div className="cta-inner">
          <h2 className="cta-title font-display">
            Ready to Start<br />
            <span className="gradient-text">Your Next Journey?</span>
          </h2>
          <p className="cta-desc">
            Book a clean, sanitized cab today. Choose from budget-friendly kilometer-based outstation 
            rates, local sightseeing packages, or download our mobile app for instant city rides.
          </p>
          <div className="cta-actions">
            <button
              className="btn btn-primary btn-lg"
              id="cta-trial-btn"
              onClick={() => scrollTo('#pricing')}
            >
              🚕 Book a Cab Now
            </button>
            <button
              className="btn btn-outline btn-lg"
              id="cta-demo-btn"
              onClick={() => scrollTo('#platform')}
            >
              📲 Get the Mobile App
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
