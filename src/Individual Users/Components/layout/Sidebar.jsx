import React from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  KeyRound,
  ShieldCheck,
  Users,
  Download,
  LogOut,
  ChevronRight
} from "lucide-react";

const navigationGroups = [
  {
    title: "Overview",
    items: [
      { id: "dashboard", label: "Dashboard", path: "/user-dashboard/dashboard", icon: <LayoutDashboard size={18} /> }
    ],
  },
  {
    title: "Applications",
    items: [
      { id: "projects", label: "My Projects", path: "/user-dashboard/projects", icon: <FolderKanban size={18} /> },
      { id: "api", label: "API & Integration", path: "/user-dashboard/api", icon: <KeyRound size={18} /> },
      { id: "auth-page", label: "Auth Pages", path: "/user-dashboard/auth-page", icon: <ShieldCheck size={18} /> },
    ],
  },
  {
    title: "User Management",
    items: [
      { id: "users", label: "Users", path: "/user-dashboard/users", icon: <Users size={18} /> },
      { id: "export", label: "Export Data", path: "/user-dashboard/export", icon: <Download size={18} /> },
    ],
  },
];

export default function Sidebar({ user }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("LoggedIn");
    navigate("/login");
  };

  return (
    <aside className="ud-sidebar">
      {/* Brand Header with Logo image */}
      <Link to="/" className="ud-brand-link">
        <div className="ud-brand">
          <img
            src="/logo.png"
            alt="Solom Services"
            className="app-brand-logo-img"
            style={{ height: "36px" }}
          />
          <div className="ud-brand-info">
            <h2>Solom Services</h2>
            <span className="console-badge">DEVELOPER CONSOLE</span>
          </div>
        </div>
      </Link>

      {/* Navigation Groups with NavLink */}
      <nav className="ud-navigation" aria-label="Dashboard navigation">
        {navigationGroups.map((group) => (
          <div className="ud-nav-group" key={group.title}>
            <div className="ud-nav-title">{group.title}</div>
            {group.items.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) => {
                  const isApiActive =
                    item.id === "api" &&
                    location.pathname.startsWith("/user-dashboard/api");
                  return `ud-nav-item ${isActive || isApiActive ? "active" : ""}`;
                }}
              >
                <span className="ud-nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="ud-nav-label">{item.label}</span>
                <ChevronRight className="nav-arrow" size={14} />
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Sidebar Footer User Info & Logout */}
      <div className="ud-sidebar-footer">
        <div className="ud-user-mini-card">
          <div className="ud-avatar">
            {user?.fullName ? user.fullName[0].toUpperCase() : "U"}
          </div>
          <div className="user-text">
            <strong>{user?.fullName || "Developer"}</strong>
            <span>{user?.email || "Individual Developer"}</span>
          </div>
          <button 
            type="button" 
            className="ud-logout-btn"
            onClick={handleLogout}
            title="Log Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}