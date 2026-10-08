import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, LogOut, ArrowRight } from "lucide-react";
import ThemeSelector from "./common/ThemeSelector";
import "./Header.css";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = localStorage.getItem("LoggedIn");
    const storedUser = localStorage.getItem("user");

    if (loggedInUser === "true" || storedUser) {
      setIsLoggedIn(true);
      if (storedUser) {
        try {
          setUserData(JSON.parse(storedUser));
        } catch (e) {
          console.error("Failed to parse user data", e);
        }
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("LoggedIn");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const getDashboardRoute = () => {
    if (!userData) return "/user-dashboard";
    if (userData.roleName === "ADMIN") return "/admin-dashboard";
    if (userData.roleName === "ORGANIZATION") return "/organization-dashboard";
    return "/user-dashboard";
  };

  return (
    <header className="navbar-modern">
      <div className="navbar-glow" aria-hidden="true" />
      <div className="logo-section">
        <Link to="/" className="brand-logo-wrapper">
          <img
            src="/logo.png"
            alt="Solom Services Logo"
            className="app-brand-logo-img"
          />
          <div className="brand-text-container">
            <span className="brand-name">
              Solom <span className="brand-highlight">Services</span>
            </span>
            <span className="brand-tag">AUTH PLATFORM</span>
          </div>
        </Link>
      </div>

      <nav className="nav-actions">
        {/* Theme Selector Widget */}
        <ThemeSelector compact={false} />

        {isLoggedIn ? (
          <div className="user-nav-group">
            <Link to={getDashboardRoute()} className="nav-btn dashboard-btn">
              <LayoutDashboard size={17} />
              <span>Console</span>
            </Link>

            <div className="user-profile-badge">
              <div className="avatar-circle">
                {userData?.fullName ? userData.fullName[0].toUpperCase() : "U"}
              </div>
              <span className="user-name-text">
                {userData?.fullName?.split(" ")[0] || "User"}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="logout-icon-btn"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <div className="nav-links">
            <Link to="/login" className="nav-link-item">
              Log in
            </Link>

            <Link to="/register" className="register-glow-btn">
              <span>Get Started Free</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}