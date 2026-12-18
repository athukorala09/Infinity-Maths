import SiteLayout from "../components/SiteLayout";
import "../pages/InfoPages.css";

function PrivacyPolicyPage() {
  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">PRIVACY POLICY</span>
          <h1>Your Privacy Matters</h1>
          <p>
            This page explains how Infinity-Maths collects, uses, and protects your
            information when you use our learning platform.
          </p>
        </div>
      </section>

      <section className="info-content">
        <div className="info-card wide">
          <h2>Information We Collect</h2>
          <p>
            We may collect basic account details such as your name, email
            address, and learning preferences when you register or contact us.
          </p>

          <h2>How We Use Your Information</h2>
          <ul className="info-list">
            <li>To create and manage your Infinity-Maths account</li>
            <li>To provide access to learning materials and features</li>
            <li>To respond to questions and support requests</li>
            <li>To improve the learning experience on our platform</li>
          </ul>

          <h2>Data Protection</h2>
          <p>
            We take reasonable steps to keep your personal information safe.
            We do not sell your personal data to third parties.
          </p>

          <h2>Contact</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us
            at <a className="contact-link" href="mailto:info@infinity-maths.lk">info@infinity-maths.lk</a>.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}

export default PrivacyPolicyPage;
