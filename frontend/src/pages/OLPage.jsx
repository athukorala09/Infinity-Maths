
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen,
  Calculator,
  Search,
  ArrowRight,
  GraduationCap,
  FunctionSquare,
  Shapes,
  Ruler,
  Sigma,
  ChartNoAxesCombined
} from "lucide-react";

import "./LearningPages.css";
import { isLoggedIn } from "../utils/auth";
import LoginRequiredModal from "../components/LoginRequiredModal";

function OLPage() {
  const [selectedGrade, setSelectedGrade] = useState("Grade 10");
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
    "Grade 10": [
      { title: "Algebra", description: "Learn algebraic expressions and equations.", icon: FunctionSquare },
      { title: "Geometry", description: "Explore shapes, angles and geometric properties.", icon: Shapes },
      { title: "Mensuration", description: "Understand area, volume and measurements.", icon: Ruler },
      { title: "Number Systems", description: "Learn numbers and their mathematical properties.", icon: Calculator },
      { title: "Statistics", description: "Understand data, graphs and averages.", icon: ChartNoAxesCombined },
      { title: "Sets", description: "Explore sets and their operations.", icon: Sigma }
    ],
    "Grade 11": [
      { title: "Quadratic Equations", description: "Solve quadratic equations step by step.", icon: FunctionSquare },
      { title: "Trigonometry", description: "Understand trigonometric ratios and applications.", icon: Calculator },
      { title: "Geometry", description: "Explore advanced geometric concepts.", icon: Shapes },
      { title: "Probability", description: "Learn probability and mathematical reasoning.", icon: Sigma },
      { title: "Graphs", description: "Understand graphs and their applications.", icon: ChartNoAxesCombined },
      { title: "Mensuration", description: "Practice advanced measurement problems.", icon: Ruler }
    ]
  };

  const filteredTopics = topics[selectedGrade].filter((topic) =>
    `${topic.title} ${topic.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="learning-page">

      <section className="learning-hero ol-hero">
        <div className="learning-hero-content">
          <span className="learning-label">
            <GraduationCap size={18} /> ORDINARY LEVEL
          </span>

          <h1>
            O/L Mathematics
            <br />
            <span>Learn. Practice. Succeed.</span>
          </h1>

          <p>
            Build your mathematical knowledge with organized lessons,
            study notes, formulas and practice questions for Grade 10
            and Grade 11.
          </p>

          <a href="#ol-topics" className="learning-hero-btn">
            Explore Topics <ArrowRight size={18} />
          </a>
        </div>

        <div className="learning-hero-decoration">
          <div className="decoration-circle">∑</div>
          <span className="math-symbol symbol-one">π</span>
          <span className="math-symbol symbol-two">√x</span>
          <span className="math-symbol symbol-three">x²</span>
        </div>
      </section>

      <section className="learning-container">

        <div className="learning-heading">
          <span className="section-label">YOUR LEARNING JOURNEY</span>
          <h2>Select Your Grade</h2>
          <p>Choose your grade to explore mathematics topics.</p>
        </div>

        <div className="grade-grid">
          <button
            className={`grade-card ${selectedGrade === "Grade 10" ? "selected" : ""}`}
            onClick={() => {
              setSelectedGrade("Grade 10");
              setSearch("");
            }}
          >
            <div className="grade-icon">
              <BookOpen size={30} />
            </div>
            <h3>Grade 10</h3>
            <p>Build your mathematical foundation.</p>
            <span>Explore Grade 10 <ArrowRight size={16} /></span>
          </button>

          <button
            className={`grade-card ${selectedGrade === "Grade 11" ? "selected" : ""}`}
            onClick={() => {
              setSelectedGrade("Grade 11");
              setSearch("");
            }}
          >
            <div className="grade-icon">
              <GraduationCap size={30} />
            </div>
            <h3>Grade 11</h3>
            <p>Prepare for your O/L examination.</p>
            <span>Explore Grade 11 <ArrowRight size={16} /></span>
          </button>
        </div>

        <div className="topics-section" id="ol-topics">
          <div className="topics-heading">
            <div>
              <span className="section-label">MATHEMATICS SYLLABUS</span>
              <h2>{selectedGrade} Topics</h2>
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
              placeholder="Search topics..."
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
          <Calculator size={35} />
          <div>
            <h3>Make Mathematics Easier</h3>
            <p>
              Study topic by topic, understand the theory and improve
              your knowledge with practice questions.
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

export default OLPage;
