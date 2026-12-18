
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
    Calculator,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    GraduationCap,
    ArrowRight,
    BookOpen,
    CheckCircle,
    AlertCircle
} from "lucide-react";

import "./RegisterPage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function RegisterPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        password: "",
        confirmPassword: "",
        student_level: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const {
            full_name,
            email,
            password,
            confirmPassword,
            student_level
        } = formData;

        if (
            !full_name.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword ||
            !student_level
        ) {
            setError("Please complete all fields.");
            return;
        }

        if (full_name.trim().length < 3) {
            setError("Full name must contain at least 3 characters.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        if (password.length < 8 || password.length > 72) {
            setError("Password must contain between 8 and 72 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                `${API_URL}/api/auth/register`,
                {
                    full_name: full_name.trim(),
                    email: email.trim().toLowerCase(),
                    password,
                    student_level
                }
            );

            if (response.data?.success) {
                setSuccess(
                    "Your account has been created successfully! Redirecting to login..."
                );

                setFormData({
                    full_name: "",
                    email: "",
                    password: "",
                    confirmPassword: "",
                    student_level: ""
                });

                setTimeout(() => {
                    navigate("/login", {
                        replace: true,
                        state: {
                            message: "Registration successful! Please log in."
                        }
                    });
                }, 1500);

            } else {
                setError(
                    response.data?.message || "Registration failed."
                );
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to register. Please try again."
            );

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
                        <GraduationCap size={17} />
                        YOUR LEARNING JOURNEY STARTS HERE
                    </div>

                    <h1>
                        Unlock Your
                        <br />
                        Mathematical
                        <br />
                        <span>Potential.</span>
                    </h1>

                    <p>
                        Join Infinity-Maths and make mathematics easier.
                        Explore study notes, formulas, lessons and
                        learning resources designed for your success.
                    </p>

                    <div className="register-benefits">
                        <div>
                            <CheckCircle size={19} />
                            <span>Organized O/L and A/L study materials</span>
                        </div>

                        <div>
                            <CheckCircle size={19} />
                            <span>Learn at your own pace</span>
                        </div>

                        <div>
                            <CheckCircle size={19} />
                            <span>Improve with practice questions</span>
                        </div>
                    </div>

                </div>

                <div className="register-math-decoration">
                    <span>π</span>
                    <span>Σ</span>
                    <span>√x</span>
                    <span>x²</span>
                </div>

                <p className="register-copyright">
                    © 2026 Infinity-Maths. All rights reserved.
                </p>

            </div>

            <div className="register-right">

                <div className="register-form-container">

                    <div className="register-mobile-logo">
                        <Calculator size={25} />
                        <span>Infinity<span>-Maths</span></span>
                    </div>

                    <div className="register-heading">
                        <span className="register-small-label">
                            CREATE YOUR ACCOUNT
                        </span>

                        <h2>Join Infinity-Maths</h2>

                        <p>
                            Create your student account and start learning today.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="register-field">
                            <label htmlFor="full_name">Full Name</label>

                            <div className="register-input-wrapper">
                                <User size={19} />

                                <input
                                    type="text"
                                    id="full_name"
                                    name="full_name"
                                    placeholder="Enter your full name"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="register-field">
                            <label htmlFor="email">Email Address</label>

                            <div className="register-input-wrapper">
                                <Mail size={19} />

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="example@gmail.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="register-field">
                            <label htmlFor="student_level">
                                Select Your Academic Level
                            </label>

                            <div className="register-input-wrapper">
                                <GraduationCap size={20} />

                                <select
                                    id="student_level"
                                    name="student_level"
                                    value={formData.student_level}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Choose your level</option>
                                    <option value="OL">
                                        Ordinary Level (O/L)
                                    </option>
                                    <option value="AL">
                                        Advanced Level (A/L)
                                    </option>
                                </select>
                            </div>
                        </div>

                        <div className="register-field">
                            <label htmlFor="password">Password</label>

                            <div className="register-input-wrapper">
                                <Lock size={19} />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />}
                                </button>
                            </div>

                            <span className="register-hint">
                                Use at least 8 characters.
                            </span>
                        </div>

                        <div className="register-field">
                            <label htmlFor="confirmPassword">
                                Confirm Password
                            </label>

                            <div className="register-input-wrapper">
                                <Lock size={19} />

                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    aria-label={
                                        showConfirmPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showConfirmPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />}
                                </button>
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

                        <button
                            type="submit"
                            className="register-submit-btn"
                            disabled={loading}
                        >
                            {loading ? (
                                "Creating Account..."
                            ) : (
                                <>
                                    Create Account <ArrowRight size={19} />
                                </>
                            )}
                        </button>

                    </form>

                    <div className="register-divider">
                        <span>OR</span>
                    </div>

                    <p className="register-login-text">
                        Already have an account?
                        <Link to="/login"> Login</Link>
                    </p>

                    <Link to="/" className="register-home-link">
                        <BookOpen size={17} />
                        Back to Infinity-Maths Home
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default RegisterPage;
