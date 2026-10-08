import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { 
  Users, 
  BarChart3, 
  Rocket, 
  ArrowRight, 
  Server, 
  Lock, 
  Key, 
  Sparkles, 
  Cpu, 
  Database, 
  Cloud
} from "lucide-react";
import Button from "../Components/common/Button";
import AnimatedBackground from "../Components/common/AnimatedBackground";

export default function Home() {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(true);

  const features = [
    {
      title: "JWT Authentication",
      description: "Secure, stateless token-based authentication built with Spring Security and RSA signing.",
      icon: <Lock className="feat-icon-svg" size={28} />,
      badge: "Enterprise Security"
    },
    {
      title: "Role-Based Access (RBAC)",
      description: "Fine-grained permissions and role controls for Users, Admins, and Organizations.",
      icon: <Users className="feat-icon-svg" size={28} />,
      badge: "Granular Controls"
    },
    {
      title: "Centralized Dashboard",
      description: "Manage projects, user databases, API credentials, and export analytics from one console.",
      icon: <BarChart3 className="feat-icon-svg" size={28} />,
      badge: "Developer Suite"
    },
    {
      title: "Multi-App Support",
      description: "Single sign-on architecture supporting endless client web and mobile applications.",
      icon: <Rocket className="feat-icon-svg" size={28} />,
      badge: "Scalable Engine"
    },
  ];

  const techStack = [
    { name: "React 19", category: "Frontend Engine", icon: <Cpu size={20} /> },
    { name: "Spring Boot 3", category: "Core Backend", icon: <Server size={20} /> },
    { name: "PostgreSQL", category: "Database", icon: <Database size={20} /> },
    { name: "JWT Security", category: "Token Auth", icon: <Key size={20} /> },
    { name: "Docker", category: "Containerization", icon: <Sparkles size={20} /> },
    { name: "Cloud Native", category: "Deployment", icon: <Cloud size={20} /> },
  ];

  const checkAvailable = async () => {
    try {
      setLoadingStatus(true);
      const response = await api.get("/");
      if (response.status === 200) {
        setIsActive(true);
      }
    } catch (error) {
      console.log("Backend status check error:", error);
      setIsActive(false);
    } finally {
      setLoadingStatus(false);
    }
  };

  useEffect(() => {
    checkAvailable();
  }, []);

  return (
    <div className="home-modern">
      <AnimatedBackground variant="waves" />
      <Header />

      {/* Hero Section */}
      <section className="hero-modern">
        <div className="hero-backdrop" aria-hidden="true">
          <div className="glow-sphere sphere-1" />
          <div className="glow-sphere sphere-2" />
          <div className="hero-grid-pattern" />
        </div>

        <div className="hero-content-modern animate-fade-in">
          <div className="hero-badge">
            <Sparkles size={14} className="sparkle-icon" />
            <span>Authentication &amp; User Management Service</span>
          </div>

          <h1 className="hero-title">
            Secure Authentication <br />
            <span className="hero-title-gradient">Made Effortless</span>
          </h1>

          <p className="hero-description">
            Solom Services delivers enterprise-grade centralized authentication, token management,
            and developer APIs for modern web &amp; mobile applications.
          </p>

          <div className="hero-cta-group">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
              onClick={() => navigate("/register")}
            >
              Get Started Now
            </Button>

            <Button
              variant="glass"
              size="lg"
              onClick={() => {
                document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Features
            </Button>
          </div>

          {/* Quick Metrics Banner */}
          <div className="hero-metrics-grid">
            <div className="metric-box">
              <h3>JWT 256</h3>
              <span>Encrypted Tokens</span>
            </div>
            <div className="metric-divider" />
            <div className="metric-box">
              <h3>RBAC</h3>
              <span>Role Permissions</span>
            </div>
            <div className="metric-divider" />
            <div className="metric-box">
              <h3>OAuth 2.0</h3>
              <span>Ready Architecture</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Backend Status Bar */}
      <div className="status-bar-container">
        <div className="status-pill">
          <div className={`status-beacon ${isActive ? "online" : "offline"}`} />
          <span className="status-label">API Gateway Status:</span>
          <strong className="status-value">
            {loadingStatus ? "Pinging..." : isActive ? "Operational (200 OK)" : "Offline / Connecting"}
          </strong>
        </div>
      </div>

      {/* Features Grid Section */}
      <section className="features-section" id="features">
        <div className="section-header">
          <span className="section-subtitle">POWERFUL CAPABILITIES</span>
          <h2>Everything You Need for Modern Auth</h2>
          <p>Built from the ground up for security, speed, and seamless integration.</p>
        </div>

        <div className="features-grid-modern">
          {features.map((feature) => (
            <div key={feature.title} className="feature-card-modern glass-panel glass-panel-hover">
              <div className="feature-top">
                <div className="feature-icon-wrapper">
                  {feature.icon}
                </div>
                <span className="feature-badge-pill">{feature.badge}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Grid Section */}
      <section className="tech-section">
        <div className="section-header">
          <span className="section-subtitle">ARCHITECTURE</span>
          <h2>Powered by Next-Gen Technologies</h2>
        </div>

        <div className="tech-grid-modern">
          {techStack.map((tech) => (
            <div key={tech.name} className="tech-card-modern">
              <div className="tech-card-icon">{tech.icon}</div>
              <div className="tech-card-info">
                <strong>{tech.name}</strong>
                <span>{tech.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-modern">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="/logo.png"
                alt="Solom Services"
                className="app-brand-logo-img"
                style={{ height: "32px" }}
              />
              <span>Solom Services</span>
            </div>
            <p>Enterprise Authentication &amp; User Authorization Platform.</p>
          </div>

          <div className="footer-meta">
            <p>Built with React • Spring Boot • PostgreSQL</p>
            <p>© 2026 Solom Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}