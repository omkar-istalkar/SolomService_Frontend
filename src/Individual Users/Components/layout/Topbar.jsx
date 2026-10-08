import React from "react";
import { Bell, Search, User, Sparkles } from "lucide-react";

export default function Topbar({ title, userName }) {
  return (
    <header className="ud-header">
      <div className="ud-header-left">
        <div className="ud-breadcrumb">
          <span>Console</span>
          <span className="crumb-sep">/</span>
          <span className="crumb-active">{title}</span>
        </div>
        <h1>{title}</h1>
      </div>

      <div className="ud-header-actions">
        <div className="ud-search-box">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Quick search console..." aria-label="Quick search console" />
          <kbd>⌘K</kbd>
        </div>

        <button className="ud-icon-button" type="button" aria-label="Notifications" title="Notifications">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>

        <div className="ud-profile">
          <div className="ud-avatar large" aria-hidden="true">
            {userName ? userName[0].toUpperCase() : "U"}
          </div>
          <div className="profile-details">
            <strong>{userName || "Developer"}</strong>
            <span>Individual Developer</span>
          </div>
        </div>
      </div>
    </header>
  );
}