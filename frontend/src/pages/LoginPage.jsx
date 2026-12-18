
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

import {
    Calculator,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    BookOpen,
    CheckCircle,
    AlertCircle,
    LogIn
} from "lucide-react";

import "./RegisterPage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const loginNotice = location.state?.message || "";

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const email = formData.email.trim();
        const password = formData.password;

        if (!email || !password) {
            setError("Please complete all fields.");
            return;
        }

        const ADMIN_USERNAME = "Amindi Upeksha";
        const ADMIN_EMAIL = "amindi09@gmail.com";
        const ADMIN_PASSWORD = "Amindi09#";

        const isAdminCredential =
            (email.toLowerCase() === ADMIN_USERNAME.toLowerCase() || email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) &&
            password === ADMIN_PASSWORD;

        if (isAdminCredential) {
            const token = "admin-hardcoded-token";
            const user = {
                name: ADMIN_USERNAME,
                email: ADMIN_EMAIL,
                role: "admin"
            };

            const storage = rememberMe ? localStorage : sessionStorage;
            const otherStorage = rememberMe ? sessionStorage : localStorage;

            otherStorage.removeItem("token");
            otherStorage.removeItem("user");

            storage.setItem("token", token);
            storage.setItem("user", JSON.stringify(user));

            navigate("/admin-dashboard", { replace: true });
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                `${API_URL}/api/auth/login`,
                {
                    email: email.toLowerCase(),
                    password
                }
            );

            if (response.data?.success) {
                const { token, user } = response.data;

                if (user?.role === "admin") {
                    setError("Invalid email or password.");
                    return;
                }

                // Select storage according to Remember Me
                const storage = rememberMe
                    ? localStorage
                    : sessionStorage;

                const otherStorage = rememberMe
                    ? sessionStorage
                    : localStorage;

                // Remove old login information
                otherStorage.removeItem("token");
                otherStorage.removeItem("user");

                // Save current login information
                storage.setItem("token", token);
                storage.setItem("user", JSON.stringify(user));

                // Redirect according to account role and level
                let destination = "/";

                if (user.student_level === "OL") {
                    destination = "/ol";
                } else if (user.student_level === "AL") {
                    destination = "/al";
                }

                navigate(destination, { replace: true });

            } else {
                setError(
                    response.data?.message ||
                    "Invalid email or password."
                );
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Invalid email or password. Please try again."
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
                        <LogIn size={17} />
                        WELCOME BACK TO INFINITY-MATHS
                    </div>

                    <h1>
                        Continue Your
                        <br />
                        Learning
                        <br />
                        <span>Journey.</span>
                    </h1>

                    <p>
                        Log in to access your mathematics notes,
                        formulas, lessons and learning resources.
                        Pick up right where you left off.
                    </p>

                    <div className="register-benefits">
                        <div>
                            <CheckCircle size={19} />
                            <span>Access your O/L and A/L study materials</span>
                        </div>

                        <div>
                            <CheckCircle size={19} />
                            <span>Track your learning progress</span>
                        </div>

                        <div>
                            <CheckCircle size={19} />
                            <span>Practice and improve every day</span>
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
                            WELCOME BACK
                        </span>

                        <h2>Login to Infinity-Maths</h2>

                        <p>
                            Enter your details to access your account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate>

                        {loginNotice && (
                            <div className="login-notice" role="status">
                                <AlertCircle size={19} />
                                <span>{loginNotice}</span>
                            </div>
                        )}

                        <div className="register-field">
                            <label htmlFor="email">
                                Email Address
                            </label>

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
                            <label htmlFor="password">
                                Password
                            </label>

                            <div className="register-input-wrapper">
                                <Lock size={19} />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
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
                        </div>

                        <div className="register-options">
                            <label className="remember-me">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) =>
                                        setRememberMe(e.target.checked)
                                    }
                                />
                                <span>Remember me</span>
                            </label>

                            <Link
                                to="/forgot-password"
                                className="forgot-password-link"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {error && (
                            <div className="register-message error-message">
                                <AlertCircle size={19} />
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="register-submit-btn"
                            disabled={loading}
                        >
                            {loading ? (
                                "Logging in..."
                            ) : (
                                <>
                                    Login <ArrowRight size={19} />
                                </>
                            )}
                        </button>

                    </form>

                    <div className="register-divider">
                        <span>OR</span>
                    </div>

                    <p className="register-login-text">
                        Don't have an account?
                        <Link to="/register"> Register</Link>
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

export default LoginPage;
