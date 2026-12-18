import { Link } from "react-router-dom";
import { BookOpen, GraduationCap, FileText, Users, ArrowRight, ShieldCheck } from "lucide-react";
import SiteLayout from "../components/SiteLayout";
import "../pages/InfoPages.css";
import "./AdminManage.css";

function AdminDashboardPage() {
  let user = null;
  try {
    const raw = localStorage.getItem("user") || sessionStorage.getItem("user");
    user = raw ? JSON.parse(raw) : null;
  } catch {
    user = null;
  }

  const cards = [
    { to: "/admin/ol-notes", icon: <BookOpen size={26} />, title: "O/L Notes", desc: "Manage Ordinary Level notes separately." },
    { to: "/admin/al-notes", icon: <GraduationCap size={26} />, title: "A/L Notes", desc: "Manage Advanced Level notes separately." },
    { to: "/admin/general-notes", icon: <FileText size={26} />, title: "General Notes", desc: "Manage general study notes separately." },
    { to: "/admin/teachers", icon: <Users size={26} />, title: "Teachers", desc: "Manage teacher records separately." }
  ];

  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">ADMIN</span>
          <h1>Admin Dashboard</h1>
          <p>Welcome{user?.full_name ? ", " + user.full_name : ""}. Manage Infinity-Maths content from dedicated sections.</p>
        </div>
      </section>
      <section className="info-content">
        <div className="admin-manage">
          <div className="admin-grid">
            {cards.map((c) => (
              <Link key={c.to} to={c.to} className="admin-card">
                <div className="admin-card-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span>Manage <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
          <div className="info-card" style={{ maxWidth: 700, margin: "28px auto 0", textAlign: "center" }}>
            <ShieldCheck size={36} style={{ color: "#3978ed", marginBottom: 10 }} />
            <p style={{ margin: 0, color: "#5f6f85" }}>Each section has its own page to add, view, edit, delete, and search records independently.</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default AdminDashboardPage;
