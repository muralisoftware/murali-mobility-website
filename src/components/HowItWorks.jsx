import '../styles/Sections.css';

const STEPS = [
  {
    num: '01',
    icon: '🗺️',
    title: 'Choose Your Plan',
    desc: 'Select from kilometer-based outstation trips, local daily packages, or mobile-app rides.',
  },
  {
    num: '02',
    icon: '🚗',
    title: 'Select Your Cab',
    desc: 'Choose Hatchback, Sedan, or SUV according to your luggage and family size.',
  },
  {
    num: '03',
    icon: '📱',
    title: 'Instant Confirmation',
    desc: 'Get driver contact and vehicle details sent right to your phone via SMS & WhatsApp.',
  },
  {
    num: '04',
    icon: '✨',
    title: 'Enjoy Your Journey',
    desc: 'Board your clean, sanitized cab. Enjoy a hassle-free trip and pay after completion.',
  },
];

const ADMIN_FEATURES = [
  'Real-time booking estimates (kilometer, duration, total costs)',
  'Multi-stop outstation route planner for tourists',
  'Select from hatchback, premium sedan, or spacious SUV',
  'Regional-language-speaking tourist-friendly drivers',
  'GST-compliant travel billing sent straight to WhatsApp',
  '24/7 dedicated traveler support helpline',
];

const MOBILE_FEATURES = [
  'One-tap passenger login via phone OTP verification',
  'Instant on-demand city cab bookings in under 10 seconds',
  'Real-time GPS cab tracking & active driver arrival alerts',
  'Itemized digital receipts sent to email after every trip',
  'Secure mobile app available for both Android & iOS',
  'Up to 15% discount on app-exclusive ride bookings',
];

function MockDashboard() {
  return (
    <div className="mock-dashboard" style={{ background: 'var(--clr-bg-alt)', color: 'var(--clr-text)' }}>
      <div className="mock-topbar" style={{ borderBottom: '1px solid var(--clr-border)' }}>
        <div className="mock-dots">
          <span className="mock-dot mock-dot-r" />
          <span className="mock-dot mock-dot-y" />
          <span className="mock-dot mock-dot-g" />
        </div>
        <span className="mock-title" style={{ color: 'var(--clr-text-muted)' }}>Murali Mobility — Instant Route Fare Estimator</span>
        <span style={{ fontSize: '0.7rem', color: 'var(--clr-green)', fontWeight: 600 }}>Active ●</span>
      </div>
      <div className="mock-stat-row">
        <div className="mock-stat-card" style={{ background: 'rgba(37,99,235,0.04)', borderColor: 'rgba(37,99,235,0.12)' }}>
          <div className="mock-stat-card-num" style={{ color: 'var(--clr-blue)' }}>350 km</div>
          <div className="mock-stat-card-label" style={{ color: 'var(--clr-text-muted)' }}>Round Trip Distance</div>
        </div>
        <div className="mock-stat-card" style={{ background: 'rgba(37,99,235,0.04)', borderColor: 'rgba(37,99,235,0.12)' }}>
          <div className="mock-stat-card-num" style={{ color: 'var(--clr-blue)' }}>₹4,200</div>
          <div className="mock-stat-card-label" style={{ color: 'var(--clr-text-muted)' }}>Sedan Class Fare</div>
        </div>
        <div className="mock-stat-card" style={{ background: 'rgba(37,99,235,0.04)', borderColor: 'rgba(37,99,235,0.12)' }}>
          <div className="mock-stat-card-num" style={{ color: 'var(--clr-blue)' }}>1 Day</div>
          <div className="mock-stat-card-label" style={{ color: 'var(--clr-text-muted)' }}>Travel Duration</div>
        </div>
      </div>
      <div className="mock-table" style={{ borderColor: 'var(--clr-border)' }}>
        <div className="mock-table-row header" style={{ background: 'rgba(15,23,42,0.03)', color: 'var(--clr-text-dim)' }}>
          <span>Fare Element</span>
          <span>Details</span>
          <span>Cost</span>
        </div>
        <div className="mock-table-row" style={{ borderColor: 'var(--clr-border)' }}>
          <span>Base Rate</span>
          <span>₹12/km × 350km</span>
          <span>₹4,200</span>
        </div>
        <div className="mock-table-row" style={{ borderColor: 'var(--clr-border)' }}>
          <span>Driver Allowance</span>
          <span>1 Day Local Duty</span>
          <span>Included</span>
        </div>
        <div className="mock-table-row" style={{ borderColor: 'var(--clr-border)' }}>
          <span>Toll & State Tax</span>
          <span>Actuals (Pay on road)</span>
          <span style={{ color: 'var(--clr-text-dim)' }}>Excluded</span>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <>
      {/* How to Book */}
      <section className="how-it-works section" id="how-it-works" aria-label="How it works">
        <div className="container">
          <div className="hiw-header">
            <div className="section-label">Easy Booking</div>
            <h2 className="section-title font-display">
              Four Easy Steps to <span className="gradient-text">Start Your Trip</span>
            </h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>
              No complex registrations. Choose a plan, pick a vehicle class, and head out with absolute peace of mind.
            </p>
          </div>

          <div className="hiw-steps">
            {STEPS.map((step) => (
              <div className="hiw-step" key={step.num}>
                <div className="hiw-step-number">{step.num}</div>
                <span className="hiw-step-icon" aria-hidden="true">{step.icon}</span>
                <h3 className="hiw-step-title">{step.title}</h3>
                <p className="hiw-step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Showcase */}
      <section className="platform section" id="platform" aria-label="Platform showcase">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <div className="section-label">Booking Platform</div>
            <h2 className="section-title font-display">
              Seamless Booking Experience.<br />
              <span className="gradient-text">Web + Mobile App.</span>
            </h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>
              Calculate outstation tariffs instantly online, or download our mobile app to summon a clean, sanitized cab right to your location.
            </p>
          </div>

          {/* Web Estimator */}
          <div className="platform-split" style={{ marginBottom: '5rem' }}>
            <div className="platform-visual">
              <MockDashboard />
            </div>
            <div className="platform-text">
              <div className="badge badge-blue" style={{ marginBottom: '1.25rem' }}>
                🖥️ Online Fare Estimator
              </div>
              <h3 className="section-title font-display" style={{ fontSize: '1.75rem' }}>
                Instant Fare Quotation.<br />
                <span className="gradient-text">Zero Guesswork.</span>
              </h3>
              <p className="section-desc">
                Plan your outstation trip or local tour packages on our website. Enter your route to view actual kilometer estimates and choose your pricing option.
              </p>
              <ul className="platform-features-list">
                {ADMIN_FEATURES.map((f) => (
                  <li key={f} className="platform-feature-item">
                    <span className="platform-feature-check" aria-hidden="true">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#pricing" className="btn btn-primary" id="admin-platform-cta" onClick={(e) => { e.preventDefault(); document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Calculate Travel Fare →
              </a>
            </div>
          </div>

          {/* Mobile App */}
          <div className="platform-split reverse">
            <div className="platform-text">
              <div className="badge badge-gold" style={{ marginBottom: '1.25rem' }}>
                📱 Traveler Companion App
              </div>
              <h3 className="section-title font-display" style={{ fontSize: '1.75rem' }}>
                Book Cabs in Your<br />
                <span className="gradient-text-gold">Pocket.</span>
              </h3>
              <p className="section-desc">
                Get our mobile app for secure OTP login, real-time GPS tracking of your cab, paperless digital invoices, and exclusive dynamic ride discounts.
              </p>
              <ul className="platform-features-list">
                {MOBILE_FEATURES.map((f) => (
                  <li key={f} className="platform-feature-item">
                    <span className="platform-feature-check" aria-hidden="true">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#pricing" className="btn btn-gold" id="mobile-platform-cta" onClick={(e) => { e.preventDefault(); document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Download Booking App →
              </a>
            </div>
            <div className="platform-visual" style={{ padding: '2rem', background: 'var(--clr-bg-alt)' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.7)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                border: '1px solid var(--clr-border)',
              }}>
                {[
                  { screen: '📋 Travel Bookings', desc: 'Schedule one-day or long outstation trips', color: '#c59b27' },
                  { screen: '🗺️ Live Cab Tracking', desc: 'Real-time GPS location of your driver', color: '#1d4ed8' },
                  { screen: '🧾 Digital Receipts',  desc: 'Download PDF billing instantly on mobile', color: '#059669' },
                  { screen: '🔐 Safety Alerts',     desc: 'SOS button & OTP booking safety features', color: '#7c3aed' },
                ].map((item) => (
                  <div key={item.screen} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '0.9rem 1.1rem',
                    background: 'rgba(255,255,255,0.95)',
                    border: '1px solid var(--clr-border)',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '0.75rem',
                    transition: 'var(--transition)',
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>{item.screen.split(' ')[0]}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--clr-text)', marginBottom: '0.2rem' }}>
                        {item.screen.slice(2)}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--clr-text-muted)' }}>{item.desc}</div>
                    </div>
                    <span style={{ marginLeft: 'auto', color: item.color, fontSize: '0.8rem', fontWeight: 600 }}>→</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
