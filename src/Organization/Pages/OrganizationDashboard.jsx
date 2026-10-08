import React from 'react';
import Header from '../../Components/Header';
import { Building2, Users } from 'lucide-react';

export default function OrganizationDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark-root)', color: 'white' }}>
      <Header />
      <div className="ud-content animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="ud-welcome-modern" style={{ marginTop: '20px' }}>
          <div className="welcome-text-container">
            <span className="ud-eyebrow"><Building2 size={14} /> ENTERPRISE WORKSPACE</span>
            <h2>Organization Console — Welcome, {user.fullName || 'Organization Admin'}</h2>
            <p>Manage your corporate organization workspace, team members, and enterprise APIs.</p>
          </div>
        </div>

        <div className="ud-kpi-grid">
          <div className="ud-kpi-card glass-panel">
            <div className="ud-kpi-icon-box"><Building2 size={22} /></div>
            <div className="ud-kpi-info">
              <span>Organization</span>
              <strong>Corporate Plan</strong>
              <small>Enterprise Tier</small>
            </div>
          </div>
          <div className="ud-kpi-card glass-panel">
            <div className="ud-kpi-icon-box"><Users size={22} /></div>
            <div className="ud-kpi-info">
              <span>Team Seats</span>
              <strong>Unlimited</strong>
              <small>Multi-tenant active</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}