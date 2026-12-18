import SiteLayout from "../components/SiteLayout";
import "../pages/InfoPages.css";

function HelpPage() {
  const faqs = [
    {
      q: "Can I view O/L, A/L, Teachers, and Notes pages without login?",
      a: "Yes. You can browse those pages and see titles, names, and short descriptions without logging in."
    },
    {
      q: "Why do I need to login to view lesson details?",
      a: "Full lesson details, notes, videos, PDFs, and downloads are available to logged-in students. When you click a protected action, you will be asked to login."
    },
    {
      q: "What happens after I login?",
      a: "After a successful login, you will be redirected back to the page you tried to access."
    },
    {
      q: "How can I contact Infinity-Maths?",
      a: "You can email us at info@infinity-maths.lk or call +94 77 123 4567 during support hours."
    }
  ];

  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">HELP / FAQ</span>
          <h1>Frequently Asked Questions</h1>
          <p>
            Find quick answers to common questions about using Infinity-Maths and
            accessing learning materials.
          </p>
        </div>
      </section>

      <section className="info-content">
        <div className="info-card wide">
          <div className="faq-list">
            {faqs.map((item) => (
              <div className="faq-item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default HelpPage;
