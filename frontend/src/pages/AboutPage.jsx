import SiteLayout from "../components/SiteLayout";
import "../pages/InfoPages.css";

function AboutPage() {
  return (
    <SiteLayout>
      <section className="info-hero">
        <div className="info-hero-inner">
          <span className="section-label">ABOUT INFINITY-MATHS</span>
          <h1>Making Mathematics Simple for Every Student</h1>
          <p>
            Infinity-Maths is a learning platform built to help O/L and A/L students
            understand mathematics with clear lessons, organized notes, and
            trusted guidance.
          </p>
        </div>
      </section>

      <section className="info-content">
        <div className="info-card wide">
          <h2>Who We Are</h2>
          <p>
            Infinity-Maths brings together study notes, topic-based lessons, and
            helpful resources in one place. Our goal is to make mathematics
            easier to learn and more enjoyable for every student.
          </p>

          <h2>Our Mission</h2>
          <p>
            We aim to support students with quality learning materials,
            step-by-step explanations, and exam-focused practice so they can
            build confidence and succeed in mathematics.
          </p>

          <h2>What You Can Find Here</h2>
          <ul className="info-list">
            <li>Organized O/L and A/L mathematics topics</li>
            <li>Study notes and clear explanations</li>
            <li>Guidance from experienced teachers</li>
            <li>A simple, student-friendly learning experience</li>
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}

export default AboutPage;
