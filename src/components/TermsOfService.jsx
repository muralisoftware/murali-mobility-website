import '../styles/Legal.css';

export default function TermsOfService({ goHome }) {
  return (
    <div className="legal-page">
      <div className="container">
        <article className="legal-card animate-slide-up">
          <header className="legal-header">
            <h1 className="legal-title font-display">
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <div className="legal-meta">Last Updated: June 20, 2026</div>
          </header>

          <div className="legal-content">
            <section className="legal-section">
              <h2 className="legal-section-title">1. Acceptance of Terms</h2>
              <p>
                By accessing, browsing, or using the Murali Mobility website, passenger app, or calling our helpline to book a cab, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">2. Service Description & Booking Categories</h2>
              <p>
                Murali Mobility provides passenger cab transport and travel services. We offer three primary categories of cab bookings:
              </p>
              <ul>
                <li><strong>Call Taxi Booking:</strong> Short local city point-to-point transfers based on base fares and meter readings.</li>
                <li><strong>Outstation Booking:</strong> Long-distance or intercity trips charged per kilometer (round-trip or drop).</li>
                <li><strong>Tourist Booking:</strong> Dedicated sightseeing daily packages with fixed hours and distance limits.</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">3. Pricing, Payments & Invoicing</h2>
              <p>
                Fares are calculated based on our current tariff schedules as detailed on our pricing page. You agree to pay the fare presented upon trip completion.
              </p>
              <ul>
                <li>Local Call Taxis include 2 km in the base fare. Subsequent distance is billed per kilometer.</li>
                <li>Outstation rates exclude highway toll gate charges, parking fees, and state entry permit taxes, which must be paid at actuals during the journey.</li>
                <li>Tourist day packages specify fixed hours/distance. Overages will be billed at standard extra-hour and extra-kilometer rates.</li>
                <li>Driver night duty allowance applies for journeys extending past 10:00 PM.</li>
                <li>Upon completion, a GST-compliant digital invoice will be issued via email or WhatsApp.</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">4. Cancellation & Refund Policy</h2>
              <p>
                We understand that travel plans change. For local Call Taxis, cancellations are free until the driver is dispatched. For Outstation and Tourist package bookings, cancellations must be requested at least 2 hours before the scheduled pickup time to avoid a nominal cancellation fee (intended to compensate the assigned driver).
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">5. Passenger Safety & Conduct</h2>
              <p>
                Murali Mobility enforces a strict code of conduct for passenger safety. Illegal substances, smoking, and disruptive behavior inside our cabs are strictly prohibited. Drivers reserve the right to terminate a journey early if safety guidelines are violated.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">6. Limitation of Liability</h2>
              <p>
                While Murali Mobility makes every effort to ensure prompt dispatch and transit, we are not liable for travel delays caused by unavoidable circumstances such as extreme weather, natural disasters, political strikes, or heavy traffic accidents. Valuable passenger belongings and baggage are the sole responsibility of the passenger.
              </p>
            </section>
          </div>

          <footer className="legal-footer">
            <button className="btn btn-primary" onClick={goHome}>
              ← Back to Homepage
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
}
