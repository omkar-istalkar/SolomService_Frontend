import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api";
import {
  FolderKanban,
  Users,
  Zap,
  KeyRound,
  Plus,
  ArrowRight,
  TrendingUp,
  MoreVertical,
  Layers,
  Sparkles
} from "lucide-react";
import Button from "../../../Components/common/Button";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";

function MetricCard({ icon, label, value, change, isPositive }) {
  return (
    <div className="ud-kpi-card glass-panel glass-panel-hover">
      <div className="ud-kpi-icon-box">
        {icon}
      </div>
      <div className="ud-kpi-info">
        <div className="ud-kpi-header-row">
          <span>{label}</span>
          <MoreVertical size={14} className="more-icon" />
        </div>
        <strong>{value}</strong>
        <div className="ud-kpi-trend">
          <small>{change}</small>
          {isPositive && <TrendingUp size={12} className="trend-icon" />}
        </div>
      </div>
    </div>
  );
}

function QuickAction({ icon, title, description, onClick }) {
  return (
    <button className="ud-quick-action" type="button" onClick={onClick}>
      <div className="quick-icon-box" aria-hidden="true">
        {icon}
      </div>
      <div className="quick-action-text">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
      <ArrowRight className="quick-arrow" size={16} />
    </button>
  );
}

function ActivityItem({ icon, title, description, time }) {
  return (
    <div className="ud-activity-item">
      <div className="activity-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="activity-content">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
      <small className="activity-time">{time}</small>
    </div>
  );
}

export default function DashboardHome({
  onAddProject,
  onSelectProject,
  user,
}) {
  const navigate = useNavigate();
  const [dashboardKpiData, setDashboardKpiData] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(true);
  const [fetchedProjects, setFetchedProjects] = useState([]);

  useEffect(() => {
    const fetchDashboardKpi = async () => {
      try {
        setLoading(true);
        const storedUser = JSON.parse(localStorage.getItem("user"));

        const response = await api.get("/api/ud/statics", {
          params: { userId: storedUser?.userId },
        });
        if (response.data) {
          setDashboardKpiData(response.data);
        }
      } catch (err) {
        console.log("Error fetching KPI stats:", err);
      } finally {
        setLoading(false);
      }
    };

    const fetchProjects = async () => {
      try {
        const response = await api.get("/api/projects/getProjects");
        if (Array.isArray(response.data)) {
          setFetchedProjects(response.data);
        }
      } catch (err) {
        console.log("Error fetching projects:", err);
      }
    };

    fetchDashboardKpi();
    fetchProjects();
  }, []);

  const totalProjects = dashboardKpiData[0] || fetchedProjects.length;
  const totalUsers = dashboardKpiData[1] ;
  const apiRequests = dashboardKpiData[2] ;
  const activeKeys = dashboardKpiData[3];

  return (
    <div className="ud-content animate-fade-in">
      <AnimatedBackground variant="dashboard" />

      {/* Welcome Banner */}
      <section className="ud-welcome-modern">
        <div className="welcome-glow" />
        <div className="welcome-text-container">
          <span className="ud-eyebrow">
            <Sparkles size={14} /> DEVELOPER CONSOLE
          </span>
          <h2>Welcome back, {user?.fullName || "om test"} 👋</h2>
          <p>
            Manage your applications, authentication APIs, and user databases from your unified workspace.
          </p>
        </div>
        <Button variant="primary" size="md" icon={<Plus size={18} />} onClick={onAddProject}>
          Add Project
        </Button>
      </section>

      {/* Metric Cards Grid - Minimal Premium Gold */}
      <section className="ud-kpi-grid" aria-label="Account metrics">
        <MetricCard
          icon={<FolderKanban size={22} />}
          label="Total Projects"
          value={totalProjects}
          change="+2 this month"
          isPositive={true}
        />
        <MetricCard
          icon={<Users size={22} />}
          label="Total Users"
          value={totalUsers}
          change="+18.7%"
          isPositive={true}
        />
        <MetricCard
          icon={<Zap size={22} />}
          label="API Requests"
          value={apiRequests}
          change="+18.7%"
          isPositive={true}
        />
        <MetricCard
          icon={<KeyRound size={22} />}
          label="Active API Keys"
          value={activeKeys}
          change="All systems operational"
          isPositive={false}
        />
      </section>

      {/* Projects Section */}
      <section className="ud-section-header">
        <div>
          <h3>Your Projects</h3>
          <p>Applications connected to your authentication workspace.</p>
        </div>
        <button
          className="ud-text-button"
          type="button"
          onClick={() => navigate("/user-dashboard/projects")}
        >
          <span>View all projects</span>
          <ArrowRight size={16} />
        </button>
      </section>

      <section className="ud-project-grid" aria-label="Projects">
        {fetchedProjects.length === 0 ? (
          <>
            <div
              className="ud-project-card glass-panel glass-panel-hover"
              onClick={() => navigate("/user-dashboard/projects")}
            >
              <div className="ud-project-top">
                <div className="ud-project-logo"><span color="red">X</span></div>
                <MoreVertical size={16} className="more-icon" />
              </div>
              <strong className="ud-project-title">Not Found</strong>
              <span className="ud-project-description">You have not added any projects yet. Create a projects first. All created projects will be shown here.</span>
            </div>
          </>
        ) : (
          fetchedProjects.slice(0, 3).map((project) => (
            <div
              className="ud-project-card glass-panel glass-panel-hover"
              key={project.id || project.projectName}
              onClick={() => navigate("/user-dashboard/projects")}
            >
              <div className="ud-project-top">
                <div className="ud-project-logo">
                  {(project.projectName || "P").charAt(0).toUpperCase()}
                </div>
                <MoreVertical size={16} className="more-icon" />
              </div>
              <strong className="ud-project-title">{project.projectName}</strong>
              <span className="ud-project-description">
                {project.projectDescription || "Authentication integration active."}
              </span>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
