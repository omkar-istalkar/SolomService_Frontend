import axios from "axios";
import { useEffect, useState } from "react";
import api from "../../../api";

function Metric({ icon, label, value, change }) {
  return (
    <div className="ud-kpi-card">
      <div className="ud-kpi-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="ud-kpi-info">
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{change}</small>
      </div>
    </div>
  );
}

function QuickAction({ icon, title, description, onClick }) {
  return (
    <button className="ud-quick-action" type="button" onClick={onClick}>
      <span className="quick-icon" aria-hidden="true">
        {icon}
      </span>
      <span>
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
      <span className="quick-arrow" aria-hidden="true">
        →
      </span>
    </button>
  );
}

function ActivityItem({ icon, title, description, time }) {
  return (
    <div className="ud-activity-item">
      <span className="activity-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="activity-content">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
      <small>{time}</small>
    </div>
  );
}

export default function DashboardHome({
  onNavigate,
  onAddProject,
  onSelectProject,
  user,
}) {
  const [dashboardKpiData, setDashboardKpiData] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [projects, setporjects] = useState([]);

  useEffect(() => {
    const fetchDashboardKpi = async () => {
      try {
        setLoading(true);
        const user = JSON.parse(localStorage.getItem("user"));

        const response = await api.get("/api/ud/statics", {
          params: { userId: user?.userId },
        });
        console.log(response.data);
        setDashboardKpiData(response.data);
      } catch (error) {
        setError(error);
        setLoading(false);
        console.log(error);
      }
    };

    const fetchProjects = async () => {
      try {
        setLoading(true);
        const user = JSON.parse(localStorage.getItem("user"));

        const response = await api.get("/api/projects/getProject");
        console.log(response.data);
        setporjects(response.data);
      } catch (error) {
        setError(error);
        setLoading(false);
        console.log(error);
      }
    };

    fetchDashboardKpi();
    fetchProjects();
  }, []);

  return (
    <div className="ud-content">
      <section className="ud-welcome">
        <div>
          <span className="ud-eyebrow">DEVELOPER CONSOLE</span>
          <h2>Welcome back, {user.fullName}</h2>
          <p>
            Manage your applications, authentication APIs and users from one
            place.
          </p>
        </div>
        <button
          className="ud-primary-button"
          type="button"
          onClick={onAddProject}
        >
          + Add Project
        </button>
      </section>

      <section className="ud-kpi-grid" aria-label="Account metrics">
        <Metric
          icon="▦"
          label="Total Projects"
          value={dashboardKpiData[0]}
          change="Across your workspace"
        />
        <Metric
          icon="♙"
          label="Total Users"
          value={dashboardKpiData[1]}
          change="Across your projects"
        />
        <Metric
          icon="</>"
          label="API Requests"
          value={dashboardKpiData[2]}
          change="+18.7% this month"
        />
        <Metric
          icon="●"
          label="Total API keys"
          value={dashboardKpiData[3]}
          change="All systems operational"
        />
      </section>

      <section className="ud-section-header">
        <div>
          <h3>My Projects</h3>
          <p>Applications connected to your authentication service.</p>
        </div>
        <button
          className="ud-text-button"
          type="button"
          onClick={() => onNavigate("projects")}
        >
          View all →
        </button>
      </section>

      <section className="ud-project-grid" aria-label="Projects">
        {projects.map((project) => (
          <button
            className="ud-project-card ud-project-card-button"
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
          >
            <span className="ud-project-top">
              <span className="ud-project-logo">{project.projectName.charAt(0)}</span>
              <span className="ud-status active">● {project.status}</span>
            </span>
            <strong className="ud-project-title">{project.projectName}</strong>
            <span className="ud-project-description">
              {project.projectDescription}
            </span>
            <span className="ud-project-meta">
              <span>
                <span>Created</span>
                <strong>{project.createdAt}</strong>
              </span>
            </span>
          </button>
        ))}
      </section>

      <section className="ud-two-column">
        <div className="ud-panel">
          <div className="ud-panel-header">
            <div>
              <h3>Quick Actions</h3>
              <p>Common developer actions.</p>
            </div>
          </div>
          <div className="ud-quick-actions">
            <QuickAction
              icon="+"
              title="Create Project"
              description="Connect a new application"
              onClick={onAddProject}
            />
            <QuickAction
              icon="</>"
              title="Generate API"
              description="View integration credentials"
              onClick={() => onNavigate("api")}
            />
            <QuickAction
              icon="◫"
              title="Auth Page"
              description="Configure login and registration"
              onClick={() => onNavigate("auth-page")}
            />
            <QuickAction
              icon="⇩"
              title="Export Users"
              description="Download application data"
              onClick={() => onNavigate("export")}
            />
          </div>
        </div>
        <div className="ud-panel">
          <div className="ud-panel-header">
            <div>
              <h3>Recent Activity</h3>
              <p>Latest activity in your account.</p>
            </div>
          </div>
          <div className="ud-activity">
            <ActivityItem
              icon="+"
              title="New project created"
              description="Task Management"
              time="2 hours ago"
            />
            <ActivityItem
              icon="♙"
              title="New user registered"
              description="E-Commerce Application"
              time="5 hours ago"
            />
            <ActivityItem
              icon="</>"
              title="API credentials generated"
              description="College Management"
              time="Yesterday"
            />
            <ActivityItem
              icon="⇩"
              title="Database exported"
              description="E-Commerce Application"
              time="2 days ago"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
