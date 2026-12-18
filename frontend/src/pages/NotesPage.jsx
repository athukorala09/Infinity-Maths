import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Download, ArrowRight, FileText } from "lucide-react";
import SiteLayout from "../components/SiteLayout";
import LoginRequiredModal from "../components/LoginRequiredModal";
import { isLoggedIn } from "../utils/auth";
import "../pages/InfoPages.css";

function NotesPage() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const notes = [
    {
      title: "Algebra Fundamentals",
      grade: "Grade 10",
      teacher: "Mr. S. Perera",
      description: "Core algebra concepts with clear examples and practice-ready explanations.",
      icon: <FileText size={28} />,
      tone: "blue"
    },
    {
      title: "Geometry and Angles",
      grade: "Grade 11",
      teacher: "Ms. N. Fernando",
      description: "Essential geometry rules, angle relationships, and exam-focused notes.",
      icon: <BookOpen size={28} />,
      tone: "purple"
    },
    {
      title: "Trigonometry Basics",
      grade: "A/L",
      teacher: "Mr. K. Jayasinghe",
      description: "Understand trigonometric ratios and identities with simple step-by-step notes.",
      icon: <FileText size={28} />,
      tone: "orange"
    },
    {
      title: "Calculus Revision Notes",
      grade: "A/L",
      teacher: "Ms. D. Silva",
      description: "A quick revision guide covering differentiation and integration essentials.",
      icon: <BookOpen size={28} />,
      tone: "green"
    }
  ];

  const handleProtectedAction = () => {
    if (isLoggedIn()) {
      alert("Full notes will be available soon.");
      return;
    }
    setShowLoginModal(true);
  };

  const goToLogin = () => {
    setShowLoginModal(false);
    navigate("/login", {
      state: { from: location.pathname, message: "Please login to view lesson details" }
    });
  };

  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">STUDY NOTES</span>
          <h1>Mathematics Study Notes</h1>
          <p>
            Browse helpful notes by grade and topic. Log in to read full notes,
            view details, and download materials.
          </p>
        </div>
      </section>

      <section className="info-content">
        <div className="resource-grid">
          {notes.map((note) => (
            <div className="resource-card" key={note.title}>
              <div className={`resource-thumb ${note.tone}`}>{note.icon}</div>
              <div className="resource-meta">{note.grade}</div>
              <h3>{note.title}</h3>
              <p className="resource-by">By {note.teacher}</p>
              <p>{note.description}</p>
              <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
                <button type="button" className="resource-action" onClick={handleProtectedAction}>
                  View Note <ArrowRight size={16} />
                </button>
                <button type="button" className="resource-action" onClick={handleProtectedAction}>
                  <Download size={16} /> Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LoginRequiredModal open={showLoginModal} onClose={() => setShowLoginModal(false)} onLogin={goToLogin} />
    </SiteLayout>
  );
}

export default NotesPage;
