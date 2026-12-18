import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Calculator,
  ArrowRight,
  Menu,
  X,
  Globe,
  Mail,
  ExternalLink,
  Share2
} from "lucide-react";
import { isLoggedIn, logout } from "../utils/auth";

function SiteLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <div className="website">
      <nav className="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
          <div className="logo-icon">
            <Calculator size={25} />
          </div>
          <span>
            Infinity<span className="logo-highlight">-Maths</span>
          </span>
        </Link>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu} end>Home</NavLink>
          <NavLink to="/ol" onClick={closeMenu}>O/L</NavLink>
          <NavLink to="/al" onClick={closeMenu}>A/L</NavLink>
          <NavLink to="/notes" onClick={closeMenu}>Notes</NavLink>
          <NavLink to="/teachers" onClick={closeMenu}>Teachers</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
        </div>

        <div className="nav-actions">
          {loggedIn ? (
            <button type="button" className="login-btn" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <Link to="/login" className="login-btn">Login</Link>
              <Link to="/register" className="signup-btn">
                Get Started <ArrowRight size={16} />
              </Link>
            </>
          )}
        </div>
      </nav>

      <main className="site-main">{children}</main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <div className="logo-icon">
                <Calculator size={24} />
              </div>
              <span>
                Infinity<span className="logo-highlight">-Maths</span>
              </span>
            </Link>

            <p>
              Making mathematics simple, accessible and enjoyable
              for every student.
            </p>

            <div className="footer-socials">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer-social-link">
                <Globe size={18} />
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="footer-social-link">
                <ExternalLink size={18} />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-link">
                <Share2 size={18} />
              </a>
              <a href="mailto:info@infinity-maths.lk" aria-label="Email" className="footer-social-link">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/ol">O/L Mathematics</Link>
            <Link to="/al">A/L Mathematics</Link>
            <Link to="/notes">Study Notes</Link>
            <Link to="/teachers">Teachers</Link>
          </div>

          <div>
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/help">Help / FAQ</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>

          <div>
            <h4>Account</h4>
            <Link to="/login">Student Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/login">Admin Login</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Infinity-Maths. All rights reserved.</p>
          <p>Designed for better learning.</p>
        </div>
      </footer>
    </div>
  );
}

export default SiteLayout;
