import '../styles/Legal.css';

export default function CookiePolicy({ goHome }) {
  return (
    <div className="legal-page">
      <div className="container">
        <article className="legal-card animate-slide-up">
          <header className="legal-header">
            <h1 className="legal-title font-display">
              Cookie <span className="gradient-text">Policy</span>
            </h1>
            <div className="legal-meta">Last Updated: June 20, 2026</div>
          </header>

          <div className="legal-content">
            <section className="legal-section">
              <h2 className="legal-section-title">1. What are Cookies?</h2>
              <p>
                Cookies are small text files stored on your computer or mobile device when you visit websites. They help websites remember your actions, logins, preferences, and details over time so you don't have to keep re-entering them whenever you come back to the site or browse from one page to another.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">2. How We Use Cookies</h2>
              <p>
                Murali Mobility uses cookies and local storage to improve your browsing experience, facilitate bookings, and analyze website traffic. The categories of cookies we use include:
              </p>
              <ul>
                <li><strong>Strictly Necessary Cookies:</strong> These are essential for our website to function. They allow you to browse the site, log into secure booking dashboards, and persist your cab selection and booking steps. Without these, our core services cannot be provided.</li>
                <li><strong>Performance and Analytics Cookies:</strong> These help us understand how visitors interact with our website by collecting information on pages visited, load times, and error messages. We use this data to troubleshoot errors and optimize page speed.</li>
                <li><strong>Functional Cookies:</strong> These enable the website to remember choices you make (such as your preferred city, search history, or language preferences) and provide enhanced, personalized features.</li>
                <li><strong>Marketing and Campaign Cookies:</strong> Used to track the performance of our referral programs and advertisements. These track if you arrived on our site from an affiliate link or search advertisement, ensuring correct attribution.</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">3. Third-Party Cookies</h2>
              <p>
                In addition to our first-party cookies, we may use trusted third-party services that set cookies on your device:
              </p>
              <ul>
                <li><strong>Google Maps API:</strong> Used for map display, geolocation searches, and route mapping on our booking screens. Google may set cookies to store preferences and user information.</li>
                <li><strong>Analytics Providers:</strong> We use privacy-focused analytics tools to monitor website health and performance anonymously.</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">4. Managing Your Cookie Preferences</h2>
              <p>
                Most web browsers automatically accept cookies, but you can modify your browser setting to decline cookies or alert you when a cookie is being sent. 
              </p>
              <p>
                Please note that if you choose to block or delete cookies, some parts of the Murali Mobility website—such as the interactive booking system, the active trip tracker, and account login sections—may not function properly.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">5. Changes to This Cookie Policy</h2>
              <p>
                We may update our Cookie Policy from time to time to reflect changes in our technology or legal guidelines. Any changes will be published here with an updated "Last Updated" date.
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
