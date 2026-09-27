import React, { useState } from "react";
import Header from "../Components/Header";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import {
    closeNotification,
    showNotification
} from "../services/notificationService";

export default function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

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

            showNotification(
                "success",
                responseData.message || "Login successful. Redirecting..."
            );

            setTimeout(() => {
                if(responseData.roleName === "USER"){
                    navigate("/user-dashboard");
                } else if (responseData.roleName === "ADMIN"){
                    navigate("/admin-dashboard");
                } else if (responseData.roleName === "ORGANIZATION"){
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
                "Login failed. Please try again.";
            showNotification("error", errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #1e40af, #020617)",
                color: "white"
            }}
        >
            <Header />

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    paddingTop: "80px"
                }}
            >
                <div
                    style={{
                        width: "400px",
                        padding: "40px",
                        borderRadius: "20px",
                        background: "rgba(255,255,255,0.08)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
                    }}
                >
                    <h1
                        style={{
                            textAlign: "center",
                            marginBottom: "10px"
                        }}
                    >
                        Welcome Back
                    </h1>

                    <p
                        style={{
                            textAlign: "center",
                            color: "#cbd5e1",
                            marginBottom: "30px"
                        }}
                    >
                        Login to your Solom Services account
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px"
                        }}
                    >
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{
                                padding: "14px",
                                borderRadius: "10px",
                                border: "1px solid #475569",
                                background: "#0f172a",
                                color: "white",
                                outline: "none",
                                width: "100%",
                                boxSizing: "border-box"
                            }}
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            style={{
                                padding: "14px",
                                borderRadius: "10px",
                                border: "1px solid #475569",
                                background: "#0f172a",
                                color: "white",
                                outline: "none",
                                width: "100%",
                                boxSizing: "border-box"
                            }}
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                padding: "14px",
                                border: "none",
                                borderRadius: "10px",
                                background: loading
                                    ? "#475569"
                                    : "linear-gradient(90deg,#4f46e5,#7c3aed)",
                                color: "white",
                                fontSize: "16px",
                                fontWeight: "bold",
                                cursor: loading ? "not-allowed" : "pointer",
                                opacity: loading ? 0.8 : 1
                            }}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <p
                        style={{
                            textAlign: "center",
                            marginTop: "20px",
                            color: "#cbd5e1"
                        }}
                    >
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            style={{
                                color: "#60a5fa",
                                cursor: "pointer",
                                fontWeight: "bold",
                                textDecoration: "none"
                            }}
                        >
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}