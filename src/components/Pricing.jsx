import '../styles/PricingFooter.css';

const PLANS = [
  {
    name: 'Call Taxi',
    price: '49',
    period: 'base fare (local city)',
    tagline: 'Quick point-to-point city rides and airport transfers. Summon a cab in under 10 minutes.',
    features: [
      { text: 'Base fare: ₹49 (includes 2 kms)', check: true },
      { text: 'Subsequent rate: ₹12 / km thereafter', check: true },
      { text: 'Hatchback, Sedan, and Auto options', check: true },
      { text: 'Instant phone call dispatch & GPS tracking', check: true },
      { text: 'Secure booking with verified OTP', check: true },
      { text: 'Flexible payment: Cash, UPI, or Cards', check: true },
      { text: 'Outstation highway permits excluded', check: false },
    ],
    cta: 'Book Call Taxi',
    ctaClass: 'btn-outline',
    featured: false,
  },
  {
    name: 'Outstation Booking',
    price: '12',
    period: 'per km (round-trip)',
    tagline: 'Perfect for inter-city travel, round trips, weekend getaways, and long-distance drops.',
    features: [
      { text: 'Sedan Class: ₹12 / km', check: true },
      { text: 'SUV Class (Ertiga/Innova): ₹18 / km', check: true },
      { text: 'Highway-certified premium drivers', check: true },
      { text: 'Flexible tourist sightseeing routes', check: true },
      { text: '24/7 highway breakdown support', check: true },
      { text: 'Tolls & State Permits at actuals', check: false },
      { text: 'Driver night allowance (₹300/night)', check: false },
    ],
    cta: 'Book Outstation Cab',
    ctaClass: 'btn-primary',
    featured: true,
    popular: true,
  },
  {
    name: 'Tourist Booking',
    price: '1,800',
    period: '8 hrs / 80 kms included',
    tagline: 'Custom daily packages for local temple tours, sightseeing, family events, and shopping.',
    features: [
      { text: 'Hatchback rate: ₹1,800 / day', check: true },
      { text: 'Sedan rate: ₹2,400 / day', check: true },
      { text: 'SUV rate: ₹3,500 / day', check: true },
      { text: 'Driver allowance included in rate', check: true },
      { text: 'Personal tourist guide driver', check: true },
      { text: 'Extra hours: ₹150 / hour', check: true },
      { text: 'Extra distance: ₹15 / km', check: true },
    ],
    cta: 'Book Tourist Package',
    ctaClass: 'btn-gold',
    featured: false,
  },
];

export default function Pricing() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="pricing section" id="pricing" aria-label="Pricing plans">
      <div className="container">
        <div className="pricing-header">
          <div className="section-label">Tariffs & Packages</div>
          <h2 className="section-title font-display">
            Transparent Pricing.<br />
            <span className="gradient-text">Zero Hidden Charges.</span>
          </h2>
          <p className="section-desc">
            Choose the booking category that fits your journey. Clear billing, professional 
            drivers, and well-maintained cabs.
          </p>
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`pricing-card${plan.featured ? ' featured' : ''}`}
              aria-label={`${plan.name} plan`}
            >
              {plan.popular && (
                <div className="pricing-popular-tag">Best Value</div>
              )}
              <div className="pricing-plan-name">{plan.name}</div>
              <div className="pricing-price-row" style={{ display: 'flex', alignItems: 'baseline', gap: '0.2rem' }}>
                <span className="pricing-currency">₹</span>
                <span className="pricing-amount">{plan.price}</span>
                <span className="pricing-period" style={{ fontSize: '0.85rem', color: 'var(--clr-text-dim)', fontWeight: 500, marginLeft: '0.25rem' }}>
                  {plan.period}
                </span>
              </div>
              <p className="pricing-tagline" style={{ marginTop: '1rem', minHeight: '3.5rem' }}>{plan.tagline}</p>
              <div className="pricing-divider" aria-hidden="true" />
              <ul className="pricing-features" role="list">
                {plan.features.map((feat) => (
                  <li key={feat.text} className="pricing-feature">
                    <span
                      className={`pricing-feature-icon ${feat.check ? 'check' : 'x'}`}
                      aria-hidden="true"
                    >
                      {feat.check ? '✓' : '✗'}
                    </span>
                    {feat.text}
                  </li>
                ))}
              </ul>
              <button
                className={`btn ${plan.ctaClass} pricing-cta`}
                id={`pricing-${plan.name.toLowerCase().replace(/\s+/g, '-')}-btn`}
                onClick={() => {
                  alert(`Booking details for ${plan.name} initiated! Please call our helpline or use our mobile app to complete reservation.`);
                }}
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
