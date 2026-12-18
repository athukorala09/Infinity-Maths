
import {
  BookOpen,
  GraduationCap,
  Calculator,
  Users,
  ArrowRight,
  Search,
  PlayCircle,
  Star,
  Lightbulb,
  Trophy,
  ChevronRight
} from "lucide-react";

import { useState } from "react";
import "./App.css";

import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import LoginRequiredModal from "./components/LoginRequiredModal";
import { isLoggedIn } from "./utils/auth";
import OLPage from "./pages/OLPage";
import ALPage from "./pages/ALPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import AdminOLNotesPage from "./pages/AdminOLNotesPage";
import AdminALNotesPage from "./pages/AdminALNotesPage";
import AdminGeneralNotesPage from "./pages/AdminGeneralNotesPage";
import AdminTeachersPage from "./pages/AdminTeachersPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";
import HelpPage from "./pages/HelpPage";
import NotesPage from "./pages/NotesPage";
import TeachersPage from "./pages/TeachersPage";

// HOME PAGE
function HomePage() {
  const [search, setSearch] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleProtectedNoteAction = (e) => {
    e.preventDefault();
    if (isLoggedIn()) {
      alert("Lesson details will be available soon.");
      return;
    }
    setShowLoginModal(true);
  };

  const goToLogin = () => {
    setShowLoginModal(false);
    navigate("/login", {
      state: { from: `${location.pathname}#notes`, message: "Please login to view lesson details" }
    });
  };

  const notes = [
    {
      title: "Algebra Fundamentals",
      grade: "Grade 10",
      category: "Algebra",
      icon: "∑",
      color: "blue"
    },
    {
      title: "Geometry and Angles",
      grade: "Grade 11",
      category: "Geometry",
      icon: "△",
      color: "purple"
    },
    {
      title: "Trigonometry Basics",
      grade: "A/L",
      category: "Trigonometry",
      icon: "sin",
      color: "orange"
    }
  ];

  const features = [
    {
      icon: <BookOpen />,
      title: "Quality Study Notes",
      description: "Access organized mathematics notes for every grade."
    },
    {
      icon: <Calculator />,
      title: "Formulas & Theory",
      description: "Understand important formulas with simple explanations."
    },
    {
      icon: <Users />,
      title: "Expert Teachers",
      description: "Learn from experienced mathematics teachers."
    },
    {
      icon: <Trophy />,
      title: "Practice & Improve",
      description: "Test your knowledge with quizzes and past papers."
    }
  ];

  return (
    <SiteLayout>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-badge">
            <GraduationCap size={17} />
            Your journey to mathematical excellence
          </div>

          <h1>
            Learn Mathematics.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            Make mathematics easier with quality study notes,
            simple explanations, practice questions and expert
            guidance. Everything you need to succeed in one place.
          </p>

          <div className="hero-buttons">
            <a href="#courses" className="primary-btn">
              Explore Courses <ArrowRight size={18} />
            </a>

            <Link to="/about" className="secondary-btn">
              <PlayCircle size={19} /> Discover More
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>O/L</h3>
              <span>Learning Resources</span>
            </div>

            <div>
              <h3>A/L</h3>
              <span>Advanced Mathematics</span>
            </div>

            <div>
              <h3>100%</h3>
              <span>Learning Focused</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="math-decoration math-one">π</div>
          <div className="math-decoration math-two">∑</div>
          <div className="math-decoration math-three">√x</div>

          <div className="math-card">
            <div className="math-card-top">
              <span>Mathematics</span>
              <span className="live-dot"></span>
            </div>

            <div className="math-equation">
              <span>f(x) = </span>
              <span className="equation-highlight">x² + 2x + 1</span>
            </div>

            <div className="graph">
              <svg viewBox="0 0 350 190" role="img" aria-label="Parabola graph">
                <path
                  d="M15 95 H335 M175 10 V180"
                  stroke="#dbe4f0"
                  strokeWidth="1.5"
                />

                <path
                  d="M20 170 Q175 -130 330 170"
                  stroke="#3978ed"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />

                <circle cx="175" cy="20" r="5" fill="#3978ed" />
              </svg>
            </div>

            <div className="math-card-bottom">
              <div>
                <Calculator size={20} />
                <span>Learn step by step</span>
              </div>
              <ArrowRight size={20} />
            </div>
          </div>

          <div className="floating-card">
            <div className="floating-icon">
              <Star size={19} />
            </div>

            <div>
              <strong>Learn Smarter</strong>
              <span>Improve every day</span>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="search-section">
        <div className="search-box">
          <Search size={22} />

          <input
            type="text"
            placeholder="Search mathematics notes, topics, formulas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() =>
              document.getElementById("notes")?.scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Search
          </button>
        </div>
      </section>

      {/* COURSES */}
      <section className="section courses-section" id="courses">
        <div className="section-heading">
          <span className="section-label">CHOOSE YOUR LEVEL</span>
          <h2>Start Learning Today</h2>
          <p>
            Choose your academic level and explore your mathematics journey.
          </p>
        </div>

        <div className="course-grid">

          {/* O/L COURSE */}
          <div className="course-card ol-card">
            <div className="course-icon">
              <BookOpen size={32} />
            </div>

            <span className="course-tag">ORDINARY LEVEL</span>

            <h3>O/L Mathematics</h3>

            <p>
              Build a strong foundation with Grade 10 and Grade 11
              lessons, notes and examination preparation.
            </p>

            <div className="course-grades">
              <span>Grade 10</span>
              <span>Grade 11</span>
            </div>

            <Link to="/ol">
              Explore O/L <ArrowRight size={17} />
            </Link>
          </div>

          {/* A/L COURSE */}
          <div className="course-card al-card">
            <div className="course-icon">
              <GraduationCap size={32} />
            </div>

            <span className="course-tag">ADVANCED LEVEL</span>

            <h3>A/L Mathematics</h3>

            <p>
              Explore advanced mathematics topics, detailed theory,
              worked examples and examination resources.
            </p>

            <div className="course-grades">
              <span>Pure Mathematics</span>
              <span>Applied Mathematics</span>
            </div>

            <Link to="/al">
              Explore A/L <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="section features-section" id="about">
        <div className="section-heading">
          <span className="section-label">WHY INFINITY-MATHS?</span>
          <h2>Everything You Need to Learn</h2>
          <p>
            A complete learning experience designed to make mathematics easier.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <Link to="/notes">
                Learn more <ChevronRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* NOTES */}
      <section className="section notes-section" id="notes">
        <div className="section-heading notes-heading">
          <div>
            <span className="section-label">LEARNING MATERIALS</span>
            <h2>Popular Study Notes</h2>
            <p>Explore useful mathematics study materials.</p>
          </div>

          <Link to="/notes" className="view-all">
            View all notes <ArrowRight size={17} />
          </Link>
        </div>

        <div className="notes-grid">
          {notes
            .filter((note) =>
              `${note.title} ${note.grade} ${note.category}`
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((note, index) => (
              <div className="note-card" key={index}>
                <div className={`note-image ${note.color}`}>
                  <span>{note.icon}</span>
                  <span className="note-type">STUDY NOTE</span>
                </div>

                <div className="note-content">
                  <span className="note-grade">{note.grade}</span>
                  <h3>{note.title}</h3>
                  <p>{note.category} · Mathematics</p>

                  <a href="/login" onClick={handleProtectedNoteAction}>
                    View Note <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}

          {notes.filter((note) =>
            `${note.title} ${note.grade} ${note.category}`
              .toLowerCase()
              .includes(search.toLowerCase())
          ).length === 0 && (
            <p className="empty-notes">No matching notes found.</p>
          )}
        </div>
      </section>

      {/* TEACHERS */}
      <section className="teacher-section" id="teachers">
        <div className="teacher-content">
          <div className="teacher-icon">
            <Lightbulb size={32} />
          </div>

          <span className="section-label">LEARN FROM THE BEST</span>

          <h2>Guidance From Experienced Teachers</h2>

          <p>
            Discover mathematics teachers, explore their learning
            materials and find helpful lessons to support your studies.
          </p>

          <Link to="/teachers" className="primary-btn">
            Explore Teachers <ArrowRight size={18} />
          </Link>
        </div>

        <div className="teacher-illustration">
          <GraduationCap size={125} strokeWidth={1.2} />
          <div className="teacher-decoration">A +</div>
        </div>
      </section>

      <LoginRequiredModal open={showLoginModal} onClose={() => setShowLoginModal(false)} onLogin={goToLogin} />
    </SiteLayout>
  );
}

// MAIN ROUTING
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/ol" element={<OLPage />} />
      <Route path="/al" element={<ALPage />} />
      <Route path="/notes" element={<NotesPage />} />
      <Route path="/teachers" element={<TeachersPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/help" element={<HelpPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
      <Route path="/admin/ol-notes" element={<AdminOLNotesPage />} />
      <Route path="/admin/al-notes" element={<AdminALNotesPage />} />
      <Route path="/admin/general-notes" element={<AdminGeneralNotesPage />} />
      <Route path="/admin/teachers" element={<AdminTeachersPage />} />
      <Route path="/dashboard" element={<StudentDashboardPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}

export default App;



