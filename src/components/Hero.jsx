import '../styles/Hero.css';

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" id="home" aria-label="Hero section">
      {/* Animated background */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="hero-grid" />
      </div>

      <div className="container" style={{ width: '100%' }}>
        <div className="hero-content">

          {/* Left text */}
          <div className="hero-left animate-slide-up">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              Your Trusted Travel Partner in South India
            </div>

            <h1 className="hero-title font-display">
              <span>Call Taxi.</span>
              <span className="gradient-text">Outstation Booking.</span>
              <span>Tourist Tour.</span>
            </h1>

            <p className="hero-desc">
              Murali Mobility is South India's premier cab service. Book instant local Call Taxis, 
              budget-friendly kilometer-based Outstation trips, or customized daily Tourist packages, 
              all with transparent tariffs, professional drivers, and clean cars.
            </p>

            <div className="hero-actions">
              <button
                className="btn btn-primary btn-lg"
                id="hero-getstarted-btn"
                onClick={() => scrollTo('#pricing')}
              >
                🚕 View Tariffs & Book
              </button>
              <button
                className="btn btn-outline btn-lg"
                id="hero-demo-btn"
                onClick={() => scrollTo('#platform')}
              >
                📲 Download Mobile App
              </button>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-num">50K+</span>
                <span className="hero-stat-label">Happy Tourists</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">4.9 ★</span>
                <span className="hero-stat-label">Customer Rating</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">100%</span>
                <span className="hero-stat-label">Safe & Clean Cars</span>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="hero-right">
            <div className="hero-image-wrap" role="img" aria-label="Premium tourist cab traveling on highway">
              <img src="/hero.jpg" alt="Murali Mobility — Premium Cabs & Sightseeing" loading="eager" />
              <div className="hero-image-overlay" aria-hidden="true" />

              {/* Floating metric badges */}
              <div className="hero-card-badge hero-card-badge-1" aria-label="Outstation price per km">
                <span className="hero-card-badge-icon" aria-hidden="true">🛣️</span>
                Outstation Trip
                <span className="hero-card-badge-val" style={{ marginLeft: '0.5rem' }}>₹12 / km</span>
              </div>

              <div className="hero-card-badge hero-card-badge-2" aria-label="One-day trip rate">
                <span className="hero-card-badge-icon" aria-hidden="true">⏱️</span>
                One-Day Package
                <span className="hero-card-badge-val" style={{ marginLeft: '0.5rem' }}>₹1,800 / Day</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
