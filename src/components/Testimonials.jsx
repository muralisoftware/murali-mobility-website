import '../styles/PricingFooter.css';

const TESTIMONIALS = [
  {
    stars: 5,
    quote: 'We hired a Sedan for a family outstation trip from Chennai to Ooty. The kilometer-based pricing was extremely transparent, and our driver was professional and knew the best scenic stops!',
    name: 'Rajan Pillai',
    role: 'Family Trip Traveler — Chennai',
    avatarClass: 'testimonial-avatar-1',
    initials: 'RP',
  },
  {
    stars: 5,
    quote: 'We booked the One-Day package to tour the heritage temples around Madurai. The fixed tariff saved us from bargaining with local cabs, and the car was clean, cool, and comfortable.',
    name: 'Santhosh Kumar',
    role: 'Sightseeing Tourist — Coimbatore',
    avatarClass: 'testimonial-avatar-2',
    initials: 'SK',
  },
  {
    stars: 5,
    quote: 'The Murali Mobility app makes booking city rides incredibly easy. I use it for all my airport runs. Getting instant GST tax invoices via email and tracking the driver live is very convenient!',
    name: 'Deepa Nair',
    role: 'Frequent Commuter — Bengaluru',
    avatarClass: 'testimonial-avatar-3',
    initials: 'DN',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials" aria-label="Customer testimonials">
      <div className="container">
        <div className="testimonials-header">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title font-display">
            Trusted by Thousands of<br />
            <span className="gradient-text">Happy Travelers</span>
          </h2>
          <p className="section-desc">
            Hear from families, tourists, and daily commuters who rely on Murali Mobility 
            for safe and comfortable journeys.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="testimonial-card"
              aria-label={`Testimonial from ${t.name}`}
            >
              <div className="testimonial-stars" aria-label={`${t.stars} out of 5 stars`}>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} aria-hidden="true">★</span>
                ))}
              </div>
              <blockquote className="testimonial-quote">"{t.quote}"</blockquote>
              <div className="testimonial-author">
                <div className={`testimonial-avatar ${t.avatarClass}`} aria-hidden="true">
                  {t.initials}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
