import '../styles/Legal.css';

export default function PrivacyPolicy({ goHome }) {
  return (
    <div className="legal-page">
      <div className="container">
        <article className="legal-card animate-slide-up">
          <header className="legal-header">
            <h1 className="legal-title font-display">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <div className="legal-meta">Last Updated: June 20, 2026</div>
          </header>

          <div className="legal-content">
            <section className="legal-section">
              <h2 className="legal-section-title">1. Introduction</h2>
              <p>
                At Murali Mobility, we value your trust and are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you use our website, mobile application, or book our passenger and tourist cab services through our customer helpline.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">2. Information We Collect</h2>
              <p>
                To provide you with a reliable and safe cab service, we collect the following types of information:
              </p>
              <ul>
                <li><strong>Personal Identifiers:</strong> Name, phone number, email address, and billing address.</li>
                <li><strong>Location Information:</strong> Real-time GPS location of your mobile device when using our passenger app to track cab arrivals and navigate trips (with your explicit permission).</li>
                <li><strong>Journey Data:</strong> Pickup addresses, drop-off destinations, routes taken, trip timestamps, and travel durations.</li>
                <li><strong>Payment Information:</strong> Transaction details, payment method (credit/debit cards, UPI, digital wallets), and payment status. We do not store full credit card details on our servers; payments are processed securely by PCI-compliant gateways.</li>
                <li><strong>Device Information:</strong> Device model, operating system, IP address, and unique app instance identifiers.</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">3. How We Use Your Information</h2>
              <p>
                We use your data to operate, improve, and secure our mobility services, including:
              </p>
              <ul>
                <li>Facilitating taxi bookings, assigning drivers, and tracking journeys in real-time.</li>
                <li>Processing transactions and sending GST-compliant digital invoices via email or WhatsApp.</li>
                <li>Communicating with you regarding trip confirmations, driver updates, and customer support queries.</li>
                <li>Ensuring passenger and driver safety, managing verification processes, and detecting or preventing fraud.</li>
                <li>Improving our web application, mobile app interface, and routing algorithms.</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">4. How We Share Your Information</h2>
              <p>
                We do not sell your personal data to third parties. We share your information only under the following conditions:
              </p>
              <ul>
                <li><strong>With Assigned Drivers:</strong> We share your name, phone number, and location coordinates with the driver assigned to your trip to facilitate pickup and transit.</li>
                <li><strong>With Service Providers:</strong> We share information with trusted vendors who perform services on our behalf (e.g., payment processors, maps API providers, SMS gateways, and database hosting).</li>
                <li><strong>Legal Requirements:</strong> We may disclose information if required by law, subpoena, or government authority to cooperate with investigations or ensure safety.</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">5. Data Security & Retention</h2>
              <p>
                We employ administrative, technical, and physical security measures to protect your personal information from unauthorized access, loss, or alteration. We retain your personal data for as long as your account is active or as needed to comply with our legal, accounting, and tax auditing obligations.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">6. Your Rights & Choices</h2>
              <p>
                Depending on your location, you may have specific rights regarding your personal information:
              </p>
              <ul>
                <li><strong>Access and Correction:</strong> You can view and update your profile details in the Murali Mobility passenger app at any time.</li>
                <li><strong>Location Settings:</strong> You can disable location tracking in your mobile device's settings, although this may limit the app's booking functionality.</li>
                <li><strong>Account Deletion:</strong> You can request the deletion of your account and associated personal data by contacting our support helpline.</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">7. Updates to this Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our services or legal requirements. The updated date at the top of the page will indicate the revision date. We encourage you to review this policy periodically.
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
