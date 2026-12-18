
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen,
  GraduationCap,
  Search,
  ArrowRight,
  Calculator,
  FunctionSquare,
  ChartNoAxesCombined,
  Sigma,
  Atom,
  Shapes
} from "lucide-react";

import "./LearningPages.css";
import { isLoggedIn } from "../utils/auth";
import LoginRequiredModal from "../components/LoginRequiredModal";

function ALPage() {
  const [selectedStream, setSelectedStream] = useState("Pure Mathematics");
  const [search, setSearch] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleProtectedAction = () => {
    if (isLoggedIn()) {
      alert("Lesson details will be available soon.");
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

  const topics = {
    "Pure Mathematics": [
      { title: "Functions", description: "Understand mathematical functions and their graphs.", icon: FunctionSquare },
      { title: "Differentiation", description: "Learn differentiation and its applications.", icon: Calculator },
      { title: "Integration", description: "Explore integration techniques and applications.", icon: Sigma },
      { title: "Trigonometry", description: "Study advanced trigonometric identities.", icon: Shapes },
      { title: "Complex Numbers", description: "Understand complex numbers and operations.", icon: Atom },
      { title: "Vectors", description: "Explore vectors and their mathematical applications.", icon: ChartNoAxesCombined }
    ],
    "Applied Mathematics": [
      { title: "Mechanics", description: "Study motion, forces and physical systems.", icon: Atom },
      { title: "Statistics", description: "Understand statistical concepts and data analysis.", icon: ChartNoAxesCombined },
      { title: "Probability", description: "Explore probability and distributions.", icon: Sigma },
      { title: "Dynamics", description: "Understand motion and forces.", icon: Calculator },
      { title: "Kinematics", description: "Study motion using mathematical models.", icon: FunctionSquare },
      { title: "Mathematical Models", description: "Apply mathematics to real-world problems.", icon: Shapes }
    ]
  };

  const filteredTopics = topics[selectedStream].filter((topic) =>
    `${topic.title} ${topic.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="learning-page">

      <section className="learning-hero al-hero">
        <div className="learning-hero-content">
          <span className="learning-label">
            <GraduationCap size={18} /> ADVANCED LEVEL
          </span>

          <h1>
            A/L Mathematics
            <br />
            <span>Think Deeper. Achieve More.</span>
          </h1>

          <p>
            Explore advanced mathematics with detailed theory,
            worked examples, mathematical formulas and examination
            preparation resources.
          </p>

          <a href="#al-topics" className="learning-hero-btn">
            Explore Topics <ArrowRight size={18} />
          </a>
        </div>

        <div className="learning-hero-decoration">
          <div className="decoration-circle">∫</div>
          <span className="math-symbol symbol-one">π</span>
          <span className="math-symbol symbol-two">∞</span>
          <span className="math-symbol symbol-three">f(x)</span>
        </div>
      </section>

      <section className="learning-container">

        <div className="learning-heading">
          <span className="section-label">ADVANCED MATHEMATICS</span>
          <h2>Choose Your Subject Area</h2>
          <p>Select a subject area to explore its mathematics topics.</p>
        </div>

        <div className="grade-grid">

          <button
            className={`grade-card ${selectedStream === "Pure Mathematics" ? "selected" : ""}`}
            onClick={() => {
              setSelectedStream("Pure Mathematics");
              setSearch("");
            }}
          >
            <div className="grade-icon">
              <Calculator size={30} />
            </div>

            <h3>Pure Mathematics</h3>
            <p>Explore functions, calculus, algebra and more.</p>
            <span>Explore Pure Maths <ArrowRight size={16} /></span>
          </button>

          <button
            className={`grade-card ${selectedStream === "Applied Mathematics" ? "selected" : ""}`}
            onClick={() => {
              setSelectedStream("Applied Mathematics");
              setSearch("");
            }}
          >
            <div className="grade-icon">
              <ChartNoAxesCombined size={30} />
            </div>

            <h3>Applied Mathematics</h3>
            <p>Learn mechanics, statistics and applications.</p>
            <span>Explore Applied Maths <ArrowRight size={16} /></span>
          </button>

        </div>

        <div className="topics-section" id="al-topics">

          <div className="topics-heading">
            <div>
              <span className="section-label">MATHEMATICS SYLLABUS</span>
              <h2>{selectedStream} Topics</h2>
              <p>Choose a topic and start learning.</p>
            </div>

            <div className="topic-count">
              {filteredTopics.length} Topics
            </div>
          </div>

          <div className="learning-search">
            <Search size={21} />
            <input
              type="text"
              placeholder="Search mathematics topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="topic-grid">
            {filteredTopics.map((topic, index) => {
              const TopicIcon = topic.icon;

              return (
                <div className="topic-card" key={topic.title}>
                  <div className={`topic-icon topic-color-${index % 4}`}>
                    <TopicIcon size={27} />
                  </div>

                  <span className="topic-number">
                    TOPIC {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>

                  <button
                    className="topic-link"
                    onClick={handleProtectedAction}
                  >
                    View Lesson <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}

            {filteredTopics.length === 0 && (
              <div className="no-topics">
                <Search size={30} />
                <h3>No topics found</h3>
                <p>Try searching with another topic name.</p>
              </div>
            )}
          </div>
        </div>

        <div className="learning-info">
          <BookOpen size={35} />
          <div>
            <h3>Prepare for Your A/L Examination</h3>
            <p>
              Strengthen your knowledge with detailed explanations,
              worked examples and practice questions.
            </p>
          </div>
        </div>

      </section>

      <LoginRequiredModal
        open={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={goToLogin}
      />
    </div>
  );
}

export default ALPage;
