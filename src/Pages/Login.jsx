import React, { useState } from "react";
import Header from "../Components/Header";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import {
    closeNotification,
    showNotification
} from "../services/notificationService";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import Button from "../Components/common/Button";
import AnimatedBackground from "../Components/common/AnimatedBackground";

export default function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

        closeNotification();
    };

    const validateForm = () => {
        const trimmedEmail = formData.email.trim();
        const trimmedPassword = formData.password.trim();

        if (!trimmedEmail || !trimmedPassword) {
            showNotification("error", "Email and password are required.");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            showNotification("error", "Please enter a valid email address.");
            return false;
        }

        if (trimmedPassword.length < 6) {
            showNotification(
                "error",
                "Password must be at least 6 characters long."
            );
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        closeNotification();

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const payload = {
                email: formData.email.trim(),
                password: formData.password.trim()
            };

            const response = await api.post("/api/users/login-user", payload);
            const responseData = response.data;

            console.log("Login response: ", responseData);

            const userData = {
                userId: responseData.userId,
                fullName: responseData.fullName,
                email: responseData.email,
                roleName: responseData.roleName,
                token: responseData.token
            };

            localStorage.setItem("user", JSON.stringify(userData));
            localStorage.setItem("LoggedIn", "true");

            showNotification(
                "success",
                responseData.message || "Login successful. Redirecting..."
            );

            setTimeout(() => {
                if (responseData.roleName === "USER") {
                    navigate("/user-dashboard");
                } else if (responseData.roleName === "ADMIN") {
                    navigate("/admin-dashboard");
                } else if (responseData.roleName === "ORGANIZATION") {
                    navigate("/organization-dashboard");
                } else {
                    navigate("/");
                }
            }, 700);
        } catch (error) {
            console.error("Login error:", error);
            const errorMessage =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                "Login failed. Please check your credentials.";
            showNotification("error", errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page-container">
            <AnimatedBackground variant="waves" />
            <Header />

            <div className="auth-content-wrapper">
                <div className="auth-card-glass animate-scale-in">
                    <div className="auth-card-glow" aria-hidden="true" />
                    
                    <div className="auth-header">
                        <div className="auth-brand-logo-wrapper">
                            <img
                                src="/logo.png"
                                alt="Solom Services"
                                className="app-brand-logo-img"
                                style={{ height: "42px", maxWidth: "160px", objectFit: "contain" }}
                            />
                        </div>
                        <h2>Welcome Back</h2>
                        <p>Access your Solom Developer Console &amp; Apps</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="input-group-modern">
                            <label htmlFor="login-email">Email Address</label>
                            <div className="input-wrapper">
                                <Mail className="input-icon" size={18} />
                                <input
                                    id="login-email"
                                    type="email"
                                    name="email"
                                    placeholder="name@company.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete="email"
                                />
                            </div>
                        </div>

                        <div className="input-group-modern">
                            <div className="label-row">
                                <label htmlFor="login-password">Password</label>
                            </div>
                            <div className="input-wrapper">
                                <Lock className="input-icon" size={18} />
                                <input
                                    id="login-password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="••••••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className="eye-toggle-btn"
                                    onClick={() => setShowPassword(!showPassword)}
                                    tabIndex="-1"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            loading={loading}
                            icon={<LogIn size={18} />}
                            style={{ width: "100%", marginTop: "10px" }}
                        >
                            Log In to Console
                        </Button>
                    </form>

                    <div className="auth-footer-link">
                        <span>Don't have an account?</span>
                        <Link to="/register" className="auth-accent-link">
                            Create Account
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}