import '../styles/Features.css';

const FEATURES = [
  {
    icon: '🛣️',
    iconClass: 'icon-blue',
    title: 'Outstation Tours',
    desc: 'Comfortable intercity travel to tourist spots, heritage sites, and hill stations across South India.',
  },
  {
    icon: '⏱️',
    iconClass: 'icon-green',
    title: 'Local Sightseeing',
    desc: 'One-day fixed-rate city tour packages including temples, beaches, historical structures, and shopping hubs.',
  },
  {
    icon: '📲',
    iconClass: 'icon-purple',
    title: 'Smart App Bookings',
    desc: 'Book a ride within seconds, get real-time cab tracking, verified driver OTPs, and instant digital invoices.',
  },
  {
    icon: '🧑‍✈️',
    iconClass: 'icon-gold',
    title: 'Professional Drivers',
    desc: 'Experienced, verified drivers fluent in regional languages and well-versed in local highways and tourist routes.',
  },
  {
    icon: '✨',
    iconClass: 'icon-red',
    title: 'Premium Fleet',
    desc: 'Choose from hatchback, sedan, or luxury SUV options. All vehicles are regularly sanitized, fully insured, and GPS-tracked.',
  },
  {
    icon: '🧾',
    iconClass: 'icon-teal',
    title: 'Clear GST Billing',
    desc: 'No surprise fees or hidden charges. Get transparent billing with optional GST invoices sent straight to your WhatsApp.',
  },
];

const TICKER_ITEMS = [
  { icon: '🚗', label: 'Cabs in Fleet', val: '250+' },
  { icon: '👤', label: 'Verified Drivers', val: '300+' },
  { icon: '🌍', label: 'Tourist Cities', val: '45+' },
  { icon: '⭐', label: 'Customer Rating', val: '4.9 / 5' },
  { icon: '🛡️', label: 'Safe Kilometers', val: '5M+' },
  { icon: '📞', label: 'Support SLA', val: '24/7' },
];

export default function Features() {
  return (
    <>
      {/* Ticker band */}
      <div className="ticker-band" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-icon">{item.icon}</span>
              <span className="ticker-label">{item.label}</span>
              <span className="ticker-val">{item.val}</span>
              {i < TICKER_ITEMS.length * 2 - 1 && <span className="ticker-sep">·</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Features grid */}
      <section className="features section" id="features" aria-label="Services">
        <div className="container">
          <div className="features-header">
            <div className="section-label">Our Services</div>
            <h2 className="section-title font-display">
              Travel Comfortably,<br />
              <span className="gradient-text">Pay Transparently</span>
            </h2>
            <p className="section-desc">
              Providing tailored transport solutions for families, business travelers, 
              and tourists across South India with zero hidden charges.
            </p>
          </div>

          <div className="features-grid stagger">
            {FEATURES.map((feat, i) => (
              <article
                key={feat.title}
                className="feature-card animate-slide-up"
                aria-label={feat.title}
              >
                <div className={`feature-icon-wrap ${feat.iconClass}`} aria-hidden="true">
                  {feat.icon}
                </div>
                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-desc">{feat.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
