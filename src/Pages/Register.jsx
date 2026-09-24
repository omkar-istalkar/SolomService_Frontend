import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import {
    closeNotification,
    showNotification
} from "../services/notificationService";

export default function Register() {
    const [registrationType, setRegistrationType] = useState("individual");

    const [formData, setFormData] = useState({
        fullName: "",
        mobileNumber: "",
        address: "",
        email: "",
        password: "",
        confirmPassword: "",
        organizationName: "",
        organizationAddress: "",
        organizationPhoneNumber: ""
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

    const handleRegistrationTypeChange = (type) => {
        setRegistrationType(type);

        if (type === "individual") {
            setFormData((previousData) => ({
                ...previousData,
                organizationName: "",
                organizationAddress: "",
                organizationPhoneNumber: ""
            }));
        }

        closeNotification();
    };

    const fakeRegisterApi = async (payload) => {
        console.log("=================================");
        console.log("FAKE REGISTER API CALLED");
        console.log("=================================");
        console.log("Payload sent to backend:");
        console.log(payload);

        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message:
                        registrationType === "individual"
                            ? "Personal account created successfully."
                            : "Organization account created successfully.",
                    data: {
                        userId: 101,
                        organizationId:
                            registrationType === "organization"
                                ? 501
                                : null
                    }
                });
            }, 1500);
        });
    };

    const validateForm = () => {
        if (formData.password !== formData.confirmPassword) {
            showNotification("error", "Passwords do not match.");
            return false;
        }

        if (formData.password.length < 8) {
            showNotification(
                "error",
                "Password must contain at least 8 characters."
            );
            return false;
        }

        const mobileRegex = /^[6-9]\d{9}$/;

        if (!mobileRegex.test(formData.mobileNumber)) {
            showNotification(
                "error",
                "Please enter a valid 10-digit mobile number."
            );
            return false;
        }

        if (registrationType === "organization") {
            if (!formData.organizationName.trim()) {
                showNotification("error", "Organization name is required.");
                return false;
            }

            if (!formData.organizationAddress.trim()) {
                showNotification(
                    "error",
                    "Organization address is required."
                );
                return false;
            }

            if (!formData.organizationPhoneNumber.trim()) {
                showNotification(
                    "error",
                    "Organization phone number is required."
                );
                return false;
            }

            if (!/^[6-9]\d{9}$/.test(formData.organizationPhoneNumber)) {
                showNotification(
                    "error",
                    "Please enter a valid organization phone number."
                );
                return false;
            }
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
                registrationType,
                user: {
                    fullName: formData.fullName.trim(),
                    mobileNumber: formData.mobileNumber.trim(),
                    address: formData.address.trim(),
                    email: formData.email.trim(),
                    password: formData.password
                }
            };

            if (registrationType === "organization") {
                payload.organization = {
                    name: formData.organizationName.trim(),
                    address: formData.organizationAddress.trim(),
                    phoneNumber: formData.organizationPhoneNumber.trim()
                };
            }

            const response = await fakeRegisterApi(payload);

            if (response.success) {
                showNotification(
                    "success",
                    response.message || "Account created successfully."
                );

                setFormData((previousData) => ({
                    ...previousData,
                    password: "",
                    confirmPassword: ""
                }));

                console.log("Registration successful:", response);
            }
        } catch (err) {
            console.error("Registration error:", err);
            showNotification(
                "error",
                "Something went wrong while creating your account."
            );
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
                    paddingTop: "28px",
                    paddingBottom: "50px"
                }}
            >
                <div
                    style={{
                        width: "450px",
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
                        Create Account
                    </h1>

                    <p
                        style={{
                            textAlign: "center",
                            color: "#cbd5e1",
                            marginBottom: "24px"
                        }}
                    >
                        Join Solom Services today
                    </p>

                    <div
                        style={{
                            marginBottom: "25px",
                            padding: "5px",
                            display: "flex",
                            borderRadius: "14px",
                            background: "rgba(15,23,42,0.8)",
                            border: "1px solid rgba(148,163,184,0.2)",
                            boxShadow: "inset 0 1px 2px rgba(0,0,0,0.25)"
                        }}
                    >
                        <button
                            type="button"
                            onClick={() => handleRegistrationTypeChange("individual")}
                            style={{
                                flex: 1,
                                padding: "13px 10px",
                                border: "none",
                                borderRadius: "10px",
                                cursor: "pointer",
                                color:
                                    registrationType === "individual"
                                        ? "white"
                                        : "#94a3b8",
                                background:
                                    registrationType === "individual"
                                        ? "linear-gradient(90deg, #4f46e5, #7c3aed)"
                                        : "transparent",
                                fontSize: "14px",
                                fontWeight: "600",
                                transition: "all 0.25s ease",
                                boxShadow:
                                    registrationType === "individual"
                                        ? "0 4px 12px rgba(79,70,229,0.35)"
                                        : "none"
                            }}
                        >
                            👤 &nbsp; Individual
                        </button>

                        <button
                            type="button"
                            onClick={() => handleRegistrationTypeChange("organization")}
                            style={{
                                flex: 1,
                                padding: "13px 10px",
                                border: "none",
                                borderRadius: "10px",
                                cursor: "pointer",
                                color:
                                    registrationType === "organization"
                                        ? "white"
                                        : "#94a3b8",
                                background:
                                    registrationType === "organization"
                                        ? "linear-gradient(90deg, #4f46e5, #7c3aed)"
                                        : "transparent",
                                fontSize: "14px",
                                fontWeight: "600",
                                transition: "all 0.25s ease",
                                boxShadow:
                                    registrationType === "organization"
                                        ? "0 4px 12px rgba(79,70,229,0.35)"
                                        : "none"
                            }}
                        >
                            🏢 &nbsp; Organization
                        </button>
                    </div>

                    <div
                        style={{
                            textAlign: "center",
                            marginBottom: "22px",
                            padding: "10px 14px",
                            borderRadius: "10px",
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "#cbd5e1",
                            fontSize: "13px"
                        }}
                    >
                        {registrationType === "individual"
                            ? "Create a personal account for your projects"
                            : "Create an organization and manage your team"}
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px"
                        }}
                    >
                        <div
                            style={{
                                fontSize: "12px",
                                fontWeight: "700",
                                color: "#93c5fd",
                                letterSpacing: "1px",
                                marginTop: "5px"
                            }}
                        >
                            YOUR DETAILS
                        </div>

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        />

                        <input
                            type="tel"
                            name="mobileNumber"
                            placeholder="Mobile Number"
                            value={formData.mobileNumber}
                            onChange={handleChange}
                            maxLength="10"
                            required
                            style={inputStyle}
                        />

                        <textarea
                            name="address"
                            placeholder="Address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            rows="3"
                            style={{
                                ...inputStyle,
                                resize: "vertical",
                                fontFamily: "inherit"
                            }}
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        />

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        />

                        {registrationType === "organization" && (
                            <>
                                <div
                                    style={{
                                        fontSize: "12px",
                                        fontWeight: "700",
                                        color: "#93c5fd",
                                        letterSpacing: "1px",
                                        marginTop: "12px"
                                    }}
                                >
                                    ORGANIZATION DETAILS
                                </div>

                                <input
                                    type="text"
                                    name="organizationName"
                                    placeholder="Organization Name"
                                    value={formData.organizationName}
                                    onChange={handleChange}
                                    required
                                    style={inputStyle}
                                />

                                <textarea
                                    name="organizationAddress"
                                    placeholder="Organization Address"
                                    value={formData.organizationAddress}
                                    onChange={handleChange}
                                    required
                                    rows="3"
                                    style={{
                                        ...inputStyle,
                                        resize: "vertical",
                                        fontFamily: "inherit"
                                    }}
                                />

                                <input
                                    type="tel"
                                    name="organizationPhoneNumber"
                                    placeholder="Organization Phone Number"
                                    value={formData.organizationPhoneNumber}
                                    onChange={handleChange}
                                    maxLength="10"
                                    required
                                    style={inputStyle}
                                />
                            </>
                        )}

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
                                marginTop: "8px",
                                transition: "all 0.2s ease"
                            }}
                        >
                            {loading
                                ? "Creating Account..."
                                : registrationType === "individual"
                                ? "Create Personal Account"
                                : "Create Organization"}
                        </button>
                    </form>

                    <p
                        style={{
                            textAlign: "center",
                            marginTop: "20px",
                            color: "#cbd5e1"
                        }}
                    >
                        Already have an account? {" "}
                        <Link
                            to="/login"
                            style={{
                                color: "#60a5fa",
                                cursor: "pointer",
                                fontWeight: "bold",
                                textDecoration: "none"
                            }}
                        >
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

const inputStyle = {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #475569",
    background: "#0f172a",
    color: "white",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
    width: "100%"
};
