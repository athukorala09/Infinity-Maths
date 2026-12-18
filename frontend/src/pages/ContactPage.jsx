import SiteLayout from "../components/SiteLayout";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import "../pages/InfoPages.css";

function ContactPage() {
  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">CONTACT US</span>
          <h1>We&apos;re Here to Help</h1>
          <p>
            Have a question about Infinity-Maths, lessons, or your account? Reach out
            to us and we&apos;ll be happy to assist you.
          </p>
        </div>
      </section>

      <section className="info-content">
        <div className="info-card wide">
          <div className="info-grid">
            <div className="info-block">
              <h3><Mail size={18} color="#3978ed" /> Email</h3>
              <p><a className="contact-link" href="mailto:info@infinity-maths.lk">info@infinity-maths.lk</a></p>
            </div>
            <div className="info-block">
              <h3><Phone size={18} color="#3978ed" /> Phone</h3>
              <p><a className="contact-link" href="tel:+94771234567">+94 77 123 4567</a></p>
            </div>
            <div className="info-block">
              <h3><MapPin size={18} color="#3978ed" /> Location</h3>
              <p>Colombo, Sri Lanka</p>
            </div>
            <div className="info-block">
              <h3><Clock size={18} color="#3978ed" /> Support Hours</h3>
              <p>Monday - Saturday, 9:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default ContactPage;
