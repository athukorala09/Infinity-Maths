import SiteLayout from "../components/SiteLayout";
import "../pages/InfoPages.css";

function TermsPage() {
  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">TERMS &amp; CONDITIONS</span>
          <h1>Using Infinity-Maths</h1>
          <p>
            By accessing Infinity-Maths, you agree to use the platform responsibly and
            in accordance with these terms.
          </p>
        </div>
      </section>

      <section className="info-content">
        <div className="info-card wide">
          <h2>Use of Content</h2>
          <p>
            The lessons, notes, and materials on Infinity-Maths are provided for
            personal learning purposes. You may not copy, distribute, or resell
            content without permission.
          </p>

          <h2>User Accounts</h2>
          <p>
            You are responsible for keeping your account details secure and for
            any activity that happens under your account.
          </p>

          <h2>Acceptable Use</h2>
          <ul className="info-list">
            <li>Use the website for lawful educational purposes only</li>
            <li>Do not attempt to misuse, disrupt, or harm the platform</li>
            <li>Do not share restricted lesson content without permission</li>
          </ul>

          <h2>Changes to These Terms</h2>
          <p>
            We may update these terms from time to time. Continued use of
            Infinity-Maths means you accept the updated terms.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}

export default TermsPage;
