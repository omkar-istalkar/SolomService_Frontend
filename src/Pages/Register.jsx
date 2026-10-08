import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import {
    closeNotification,
    showNotification
} from "../services/notificationService";
import api from "../api";
import {
    User,
    Building2,
    Mail,
    Lock,
    Phone,
    MapPin,
    Eye,
    EyeOff,
    CheckCircle2
} from "lucide-react";
import Button from "../Components/common/Button";
import AnimatedBackground from "../Components/common/AnimatedBackground";

export default function Register() {
    const navigate = useNavigate();
    const [registrationType, setRegistrationType] = useState("individual");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
                email: formData.email.trim(),
                fullName: formData.fullName.trim(),
                address: formData.address.trim(),
                mobileNumber: formData.mobileNumber.trim(),
                regType:
                    registrationType === "organization"
                        ? "ORGANIZATION"
                        : "INDIVIDUAL",
                password: formData.password,
                orgName:
                    registrationType === "organization"
                        ? formData.organizationName.trim()
                        : "",
                orgAddress:
                    registrationType === "organization"
                        ? formData.organizationAddress.trim()
                        : "",
                orgPhoneNumber:
                    registrationType === "organization"
                        ? formData.organizationPhoneNumber.trim()
                        : ""
            };

            const response = await api.post("/api/users/register-user", payload);
            const responseData = response.data ?? {};

            if (response.status === 200 || response.status === 201) {
                showNotification(
                    "success",
                    responseData.message || "Account created successfully. Please login."
                );

                setFormData((previousData) => ({
                    ...previousData,
                    password: "",
                    confirmPassword: ""
                }));

                setTimeout(() => {
                    navigate("/login");
                }, 1200);
            }
        } catch (err) {
            console.error("Registration error:", err);
            showNotification(
                "error",
                err?.response?.data?.message || "Something went wrong while creating your account."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page-container">
            <AnimatedBackground variant="waves" />
            <Header />

            <div className="auth-content-wrapper wide">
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
                        <h2>Create Your Account</h2>
                        <p>Join Solom Services for centralized authentication &amp; developer tools</p>
                    </div>

                    {/* Registration Type Selector Tabs */}
                    <div className="type-toggle-pill-container">
                        <button
                            type="button"
                            onClick={() => handleRegistrationTypeChange("individual")}
                            className={`type-pill-btn ${registrationType === "individual" ? "active" : ""}`}
                        >
                            <User size={18} />
                            <span>Individual Developer</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleRegistrationTypeChange("organization")}
                            className={`type-pill-btn ${registrationType === "organization" ? "active" : ""}`}
                        >
                            <Building2 size={18} />
                            <span>Organization</span>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="section-divider-title">
                            <span>PERSONAL INFORMATION</span>
                        </div>

                        <div className="form-grid-two-col">
                            <div className="input-group-modern">
                                <label htmlFor="reg-fullname">Full Name</label>
                                <div className="input-wrapper">
                                    <User className="input-icon" size={18} />
                                    <input
                                        id="reg-fullname"
                                        type="text"
                                        name="fullName"
                                        placeholder="John Doe"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="input-group-modern">
                                <label htmlFor="reg-mobile">Mobile Number</label>
                                <div className="input-wrapper">
                                    <Phone className="input-icon" size={18} />
                                    <input
                                        id="reg-mobile"
                                        type="tel"
                                        name="mobileNumber"
                                        placeholder="10-digit number"
                                        value={formData.mobileNumber}
                                        onChange={handleChange}
                                        maxLength="10"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="input-group-modern">
                            <label htmlFor="reg-address">Address</label>
                            <div className="input-wrapper textarea-wrapper">
                                <MapPin className="input-icon textarea-icon" size={18} />
                                <textarea
                                    id="reg-address"
                                    name="address"
                                    placeholder="Enter your address..."
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                    rows="2"
                                />
                            </div>
                        </div>

                        <div className="input-group-modern">
                            <label htmlFor="reg-email">Email Address</label>
                            <div className="input-wrapper">
                                <Mail className="input-icon" size={18} />
                                <input
                                    id="reg-email"
                                    type="email"
                                    name="email"
                                    placeholder="name@company.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-grid-two-col">
                            <div className="input-group-modern">
                                <label htmlFor="reg-password">Password</label>
                                <div className="input-wrapper">
                                    <Lock className="input-icon" size={18} />
                                    <input
                                        id="reg-password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Min 8 characters"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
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

                            <div className="input-group-modern">
                                <label htmlFor="reg-confirm-password">Confirm Password</label>
                                <div className="input-wrapper">
                                    <Lock className="input-icon" size={18} />
                                    <input
                                        id="reg-confirm-password"
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        placeholder="Re-enter password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="eye-toggle-btn"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        tabIndex="-1"
                                    >
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Organization Specific Fields */}
                        {registrationType === "organization" && (
                            <div className="org-section-container animate-fade-in">
                                <div className="section-divider-title">
                                    <span>ORGANIZATION DETAILS</span>
                                </div>

                                <div className="input-group-modern">
                                    <label htmlFor="reg-org-name">Organization Name</label>
                                    <div className="input-wrapper">
                                        <Building2 className="input-icon" size={18} />
                                        <input
                                            id="reg-org-name"
                                            type="text"
                                            name="organizationName"
                                            placeholder="Acme Corp Inc."
                                            value={formData.organizationName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="input-group-modern">
                                    <label htmlFor="reg-org-phone">Organization Phone</label>
                                    <div className="input-wrapper">
                                        <Phone className="input-icon" size={18} />
                                        <input
                                            id="reg-org-phone"
                                            type="tel"
                                            name="organizationPhoneNumber"
                                            placeholder="Organization contact number"
                                            value={formData.organizationPhoneNumber}
                                            onChange={handleChange}
                                            maxLength="10"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="input-group-modern">
                                    <label htmlFor="reg-org-address">Organization Address</label>
                                    <div className="input-wrapper textarea-wrapper">
                                        <MapPin className="input-icon textarea-icon" size={18} />
                                        <textarea
                                            id="reg-org-address"
                                            name="organizationAddress"
                                            placeholder="Corporate headquarters address..."
                                            value={formData.organizationAddress}
                                            onChange={handleChange}
                                            required
                                            rows="2"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            loading={loading}
                            icon={<CheckCircle2 size={18} />}
                            style={{ width: "100%", marginTop: "10px" }}
                        >
                            {registrationType === "individual"
                                ? "Register Developer Account"
                                : "Register Organization"}
                        </Button>
                    </form>

                    <div className="auth-footer-link">
                        <span>Already have an account?</span>
                        <Link to="/login" className="auth-accent-link">
                            Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
