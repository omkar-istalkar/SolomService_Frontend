import React from 'react';
import Header from '../../Components/Header';
import { ShieldCheck, Users } from 'lucide-react';

export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark-root)', color: 'white' }}>
      <Header />
      <div className="ud-content animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="ud-welcome-modern" style={{ marginTop: '20px' }}>
          <div className="welcome-text-container">
            <span className="ud-eyebrow"><ShieldCheck size={14} /> SYSTEM ADMINISTRATION</span>
            <h2>Admin Console — Welcome, {user.fullName || 'Admin'}</h2>
            <p>Manage system-wide permissions, user roles, and server configurations.</p>
          </div>
        </div>

        <div className="ud-kpi-grid">
          <div className="ud-kpi-card glass-panel">
            <div className="ud-kpi-icon-box"><ShieldCheck size={22} /></div>
            <div className="ud-kpi-info">
              <span>Admin Status</span>
              <strong>Superuser</strong>
              <small>System Security Active</small>
            </div>
          </div>
          <div className="ud-kpi-card glass-panel">
            <div className="ud-kpi-icon-box"><Users size={22} /></div>
            <div className="ud-kpi-info">
              <span>Global Accounts</span>
              <strong>Active</strong>
              <small>All systems operational</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}