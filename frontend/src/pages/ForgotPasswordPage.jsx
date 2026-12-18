import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calculator,
  Mail,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  KeyRound
} from "lucide-react";

import "./RegisterPage.css";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setEmail(e.target.value);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      // Simulate request delay for a clear user feedback state.
      await new Promise((resolve) => setTimeout(resolve, 600));
      setSuccess("Password reset link has been sent to your email");
      setEmail("");
    } catch {
      setError("Unable to send reset link. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-left">
        <Link to="/" className="register-logo">
          <div className="register-logo-icon">
            <Calculator size={27} />
          </div>
          <span>
            Infinity<span>-Maths</span>
          </span>
        </Link>

        <div className="register-left-content">
          <div className="register-badge">
            <KeyRound size={17} />
            RESET YOUR PASSWORD
          </div>

          <h1>
            Forgot Your
            <br />
            Password?
            <br />
            <span>No Worries.</span>
          </h1>

          <p>
            Enter your email address and we&apos;ll send you a link to reset
            your password. You&apos;ll be back to learning in no time.
          </p>

          <div className="register-benefits">
            <div>
              <CheckCircle size={19} />
              <span>Quick and secure password recovery</span>
            </div>
            <div>
              <CheckCircle size={19} />
              <span>Get back to your learning materials</span>
            </div>
            <div>
              <CheckCircle size={19} />
              <span>Your account stays safe and protected</span>
            </div>
          </div>
        </div>

        <div className="register-math-decoration">
          <span>π</span>
          <span>Σ</span>
          <span>√x</span>
          <span>x²</span>
        </div>

        <p className="register-copyright">© 2026 Infinity-Maths. All rights reserved.</p>
      </div>

      <div className="register-right">
        <div className="register-form-container">
          <div className="register-mobile-logo">
            <Calculator size={25} />
            <span>Infinity<span>-Maths</span></span>
          </div>

          <div className="register-heading">
            <span className="register-small-label">PASSWORD RECOVERY</span>
            <h2>Forgot Password</h2>
            <p>Enter your email and we&apos;ll send you a reset link.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="register-field">
              <label htmlFor="email">Email Address</label>
              <div className="register-input-wrapper">
                <Mail size={19} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>
            </div>

            {error && (
              <div className="register-message error-message" role="alert">
                <AlertCircle size={19} />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="register-message success-message" role="status">
                <CheckCircle size={19} />
                <span>{success}</span>
              </div>
            )}

            <button type="submit" className="register-submit-btn" disabled={loading}>
              {loading ? (
                "Sending..."
              ) : (
                <>
                  Send Reset Link <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          <div className="register-divider">
            <span>OR</span>
          </div>

          <p className="register-login-text">
            Remember your password?
            <Link to="/login"> Back to Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
