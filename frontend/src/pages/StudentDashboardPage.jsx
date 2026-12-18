import { Link } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import SiteLayout from "../components/SiteLayout";
import "../pages/InfoPages.css";

function StudentDashboardPage() {
  let user = null;
  try {
    const raw = localStorage.getItem("user") || sessionStorage.getItem("user");
    user = raw ? JSON.parse(raw) : null;
  } catch {
    user = null;
  }

  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">STUDENT</span>
          <h1>Student Dashboard</h1>
          <p>Welcome{user?.full_name ? ", " + user.full_name : ""}. Continue your mathematics learning journey.</p>
        </div>
      </section>
      <section className="info-content">
        <div className="info-card" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <BookOpen size={48} style={{ color: "#3978ed", marginBottom: 16 }} />
          <h2>Ready to learn?</h2>
          <p style={{ marginTop: 10 }}>Explore your lessons, notes, and practice materials.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
            <Link to="/ol" className="resource-action" style={{ display: "inline-flex" }}>O/L Mathematics <ArrowRight size={16} /></Link>
            <Link to="/al" className="resource-action" style={{ display: "inline-flex" }}>A/L Mathematics <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default StudentDashboardPage;
