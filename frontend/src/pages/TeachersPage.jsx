import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { UserRound, ArrowRight, BookOpen } from "lucide-react";
import SiteLayout from "../components/SiteLayout";
import LoginRequiredModal from "../components/LoginRequiredModal";
import { isLoggedIn } from "../utils/auth";
import "../pages/InfoPages.css";

function TeachersPage() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const teachers = [
    {
      name: "Mr. S. Perera",
      subject: "O/L Mathematics",
      description: "Specializes in building strong foundations with clear explanations and exam practice.",
      tone: "blue"
    },
    {
      name: "Ms. N. Fernando",
      subject: "Geometry & Trigonometry",
      description: "Helps students understand visual concepts with simple methods and guided examples.",
      tone: "purple"
    },
    {
      name: "Mr. K. Jayasinghe",
      subject: "A/L Pure Mathematics",
      description: "Focuses on advanced theory, problem-solving techniques, and A/L exam preparation.",
      tone: "orange"
    },
    {
      name: "Ms. D. Silva",
      subject: "A/L Applied Mathematics",
      description: "Makes applied maths practical with step-by-step lessons and real exam-style questions.",
      tone: "green"
    }
  ];

  const handleProtectedAction = () => {
    if (isLoggedIn()) {
      alert("Teacher details will be available soon.");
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
      <section className="info-hero alternate">
        <div className="info-hero-inner">
          <span className="section-label">OUR TEACHERS</span>
          <h1>Learn From Experienced Teachers</h1>
          <p>
            Explore our teachers and their subjects. Log in to view full teacher
            profiles, lessons, and learning materials.
          </p>
        </div>
      </section>

      <section className="info-content">
        <div className="resource-grid">
          {teachers.map((teacher) => (
            <div className="resource-card" key={teacher.name}>
              <div className={`resource-thumb ${teacher.tone}`}>
                <UserRound size={28} />
              </div>
              <div className="resource-meta">{teacher.subject}</div>
              <h3>{teacher.name}</h3>
              <p className="resource-by"><BookOpen size={14} style={{ verticalAlign: "middle" }} /> Mathematics Teacher</p>
              <p>{teacher.description}</p>
              <button type="button" className="resource-action" onClick={handleProtectedAction}>
                View Details <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <LoginRequiredModal open={showLoginModal} onClose={() => setShowLoginModal(false)} onLogin={goToLogin} />
    </SiteLayout>
  );
}

export default TeachersPage;
