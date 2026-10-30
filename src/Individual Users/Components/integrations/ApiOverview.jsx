import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Clock3,
  FolderKanban,
  KeyRound,
  Loader2,
  Plus,
  ShieldAlert,
  Users,
} from "lucide-react";
import api from "../../../api";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";

function formatDate(value, includeTime = true) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  const options = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  if (includeTime) {
    options.hour = "2-digit";
    options.minute = "2-digit";
  } else {
    options.timeZone = "UTC";
  }

  return new Intl.DateTimeFormat("en", options).format(date);
}

function getProjectStatus(status) {
  if (status === true) return "Active";
  if (status === false) return "Inactive";
  return "Unknown";
}

function UnavailablePanel({ icon: Icon, title, description }) {
  return (
    <div className="api-overview-unavailable">
      <div className="api-overview-unavailable-icon" aria-hidden="true">
        <Icon size={22} />
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}

export default function ApiOverview({ onAddProject }) {
  const navigate = useNavigate();
  const [overview, setOverview] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchOverview = useCallback(async () => {
    const response = await api.get("/api/analytics/overview");
    const data = response.data;

    if (!data || !Array.isArray(data.projects) || !Array.isArray(data.recentActivity)) {
      throw new Error("The analytics service returned an unexpected response.");
    }

    return data;
  }, []);

  useEffect(() => {
    let isActive = true;

    fetchOverview()
      .then((data) => {
        if (isActive) setOverview(data);
      })
      .catch((error) => {
        if (isActive) {
          console.error("Unable to load API overview:", error);
          setErrorMessage(
            error.response?.data?.message ||
              error.message ||
              "Unable to load API overview."
          );
        }
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [fetchOverview]);

  const handleRetry = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      setOverview(await fetchOverview());
    } catch (error) {
      console.error("Unable to load API overview:", error);
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to load API overview."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const metrics = overview
    ? [
        {
          label: "Total Projects",
          value: overview.totalProjects,
          description: "Projects in your workspace",
          icon: FolderKanban,
        },
        {
          label: "Total API Credentials",
          value: overview.totalApiKeys,
          description: "Credentials across your projects",
          icon: KeyRound,
        },
        {
          label: "Active API Keys",
          value: overview.activeApiKeys,
          description: "Credentials currently active",
          icon: Activity,
        },
        {
          label: "Total API Requests",
          value: overview.totalRequests ?? "Not tracked",
          description: "Request logging is not enabled",
          icon: BarChart3,
          unavailable: overview.totalRequests == null,
        },
        {
          label: "Project Users",
          value: overview.totalUsers ?? "Unavailable",
          description: "Project membership data is not maintained",
          icon: Users,
          unavailable: overview.totalUsers == null,
        },
      ]
    : [];

  return (
    <div className="ud-content animate-fade-in api-overview-page">
      <AnimatedBackground variant="network" />

      <div className="ud-page-actions api-overview-header">
        <div>
          <span className="ud-eyebrow">API &amp; INTEGRATION</span>
          <h2>API Overview</h2>
          <p>
            Monitor your projects, API credentials, users, and authentication activity from one place.
          </p>
        </div>
        <button
          className="ud-primary-button glow-btn"
          type="button"
          onClick={onAddProject}
        >
          <Plus size={18} />
          <span>Create Project</span>
        </button>
      </div>

      {isLoading ? (
        <div className="ud-panel ud-loading-state glass-panel" role="status">
          <Loader2 size={24} className="ud-spinner-icon" />
          <span>Loading API overview...</span>
        </div>
      ) : errorMessage ? (
        <div className="ud-panel ud-error-state glass-panel" role="alert">
          <ShieldAlert size={30} />
          <p>{errorMessage}</p>
          <button
            className="ud-secondary-button"
            type="button"
            onClick={handleRetry}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <section className="api-overview-metrics" aria-label="API summary metrics">
            {metrics.map(({ label, value, description, icon: Icon, unavailable }) => (
              <article className="api-overview-metric glass-panel" key={label}>
                <div className="ud-kpi-icon-box" aria-hidden="true">
                  <Icon size={21} />
                </div>
                <div className="api-overview-metric-content">
                  <span>{label}</span>
                  <strong className={unavailable ? "api-overview-metric-unavailable" : ""}>
                    {value}
                  </strong>
                  <small>{description}</small>
                </div>
              </article>
            ))}
          </section>

          <section className="api-overview-analytics" aria-label="API analytics">
            <article className="ud-panel glass-panel api-overview-chart-panel">
              <div className="ud-panel-header">
                <div>
                  <h3>API Request Activity</h3>
                  <p>Request volume over time</p>
                </div>
                <Activity size={19} className="api-overview-panel-icon" />
              </div>
              <UnavailablePanel
                icon={BarChart3}
                title="Request analytics are not available"
                description="This service does not currently record API request logs, so request totals and time-series activity cannot be shown."
              />
            </article>

            <article className="ud-panel glass-panel api-overview-chart-panel">
              <div className="ud-panel-header">
                <div>
                  <h3>Usage by Project</h3>
                  <p>API requests for each project</p>
                </div>
                <FolderKanban size={19} className="api-overview-panel-icon" />
              </div>
              <UnavailablePanel
                icon={BarChart3}
                title="Project usage is not tracked"
                description="Enable request logging before comparing API usage across projects."
              />
            </article>
          </section>

          <section className="api-overview-analytics api-overview-lower">
            <article className="ud-panel glass-panel">
              <div className="ud-panel-header">
                <div>
                  <h3>Project Users</h3>
                  <p>Users associated with each project</p>
                </div>
                <Users size={19} className="api-overview-panel-icon" />
              </div>
              <UnavailablePanel
                icon={Users}
                title="Project membership counts are unavailable"
                description="A mapping entity exists, but project-user memberships are not currently maintained by the application."
              />
            </article>

            <article className="ud-panel glass-panel">
              <div className="ud-panel-header">
                <div>
                  <h3>Recent Credential Activity</h3>
                  <p>Credential creation and recorded use are shown separately</p>
                </div>
                <Clock3 size={19} className="api-overview-panel-icon" />
              </div>

              {overview.recentActivity.length === 0 ? (
                <div className="api-overview-activity-empty">
                  <KeyRound size={22} />
                  <span>No API credentials have been created yet.</span>
                </div>
              ) : (
                <div className="api-overview-activity-list">
                  {overview.recentActivity.map((item) => {
                    const isUsage = item.activityType === "LAST_USED";
                    return (
                      <div className="api-overview-activity-row" key={item.credentialId}>
                        <div className="api-overview-activity-icon" aria-hidden="true">
                          <KeyRound size={16} />
                        </div>
                        <div className="api-overview-activity-details">
                          <strong>{item.projectName} · {item.environment} credential</strong>
                          <span>
                            Credential #{item.credentialId} · {item.status}
                          </span>
                          <small>
                            {item.lastUsedAt
                              ? `Last used ${formatDate(item.lastUsedAt)}`
                              : "Last used: Not recorded"}
                            {" · "}
                            Created {formatDate(item.createdAt)}
                          </small>
                        </div>
                        <time dateTime={item.activityAt || undefined}>
                          {isUsage ? "Used" : "Created"} {formatDate(item.activityAt)}
                        </time>
                      </div>
                    );
                  })}
                </div>
              )}
            </article>
          </section>

          <section className="api-overview-projects">
            <div className="ud-section-header">
              <div>
                <h3>Your Projects</h3>
                <p>Project credentials and configuration</p>
              </div>
            </div>

            {overview.projects.length === 0 ? (
              <div className="ud-panel ud-empty-state glass-panel">
                <FolderKanban size={38} className="empty-icon" />
                <h3>No projects yet</h3>
                <p>Create a project to start managing API credentials.</p>
                <button
                  className="ud-primary-button glow-btn"
                  type="button"
                  onClick={onAddProject}
                >
                  <Plus size={16} /> Create Project
                </button>
              </div>
            ) : (
              <div className="api-overview-project-grid">
                {overview.projects.map((project) => {
                  const status = getProjectStatus(project.status);
                  const inactive = status !== "Active";
                  return (
                    <article
                      className="api-overview-project-card glass-panel glass-panel-hover"
                      key={project.projectId}
                    >
                      <div className="ud-project-top">
                        <div className="ud-project-logo">
                          {(project.projectName || "P").charAt(0).toUpperCase()}
                        </div>
                        <span className={`ud-status ${inactive ? "inactive" : "active"}`}>
                          ● {status}
                        </span>
                      </div>
                      <h4>{project.projectName}</h4>
                      <p>
                        {project.projectDescription ||
                          "No description provided for this project."}
                      </p>
                      <div className="api-overview-project-meta">
                        <span>Created</span>
                        <strong>{formatDate(project.createdAt, false)}</strong>
                      </div>
                      <div className="api-overview-credential-counts">
                        {project.totalApiKeys === 0 ? (
                          <span className="api-overview-no-keys">No API keys yet</span>
                        ) : (
                          <>
                            <span>{project.totalApiKeys} credentials</span>
                            <span>{project.activeApiKeys} active</span>
                          </>
                        )}
                      </div>
                      <button
                        className="ud-primary-button glow-btn api-overview-manage-button"
                        type="button"
                        onClick={() =>
                          navigate(`/user-dashboard/api/${project.projectId}`)
                        }
                      >
                        Manage API <ArrowRight size={16} />
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
