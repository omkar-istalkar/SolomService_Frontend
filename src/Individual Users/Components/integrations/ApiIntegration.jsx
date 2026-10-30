import { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api";
import {
  getApiKeys,
  generateApiKey,
  revokeApiKey,
  getBackendBaseUrl,
} from "../../../services/apiKeyService";
import { copyToClipboard } from "../../../utils/clipboard";
import { showNotification } from "../../../services/notificationService";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";
import {
  Copy,
  Check,
  KeyRound,
  ShieldAlert,
  AlertTriangle,
  Plus,
  Loader2,
  Trash2,
  Terminal,
  X,
  CheckCircle2,
  Layers,
  Search,
  UserRound,
  FolderKanban,
  ChartNoAxesCombined,
} from "lucide-react";

const getProjectId = (project) =>
  project?.id ?? project?.projectId ?? project?._id ?? null;

const normalizeProjectStatus = (status) => {
  if (typeof status === "boolean") {
    return status ? "Active" : "Inactive";
  }
  return status || "Active";
};

// Verified backend endpoints from Spring Boot controllers
const BACKEND_ENDPOINTS = [
  {
    method: "POST",
    endpoint: "/api/users/register-user",
    description: "Register a new developer account",
    category: "Auth",
  },
  {
    method: "POST",
    endpoint: "/api/users/login-user",
    description: "Authenticate credentials & receive JWT token",
    category: "Auth",
  },
  {
    method: "GET",
    endpoint: "/api/projects/getProjects",
    description: "Retrieve all projects for authenticated user",
    category: "Projects",
  },
  {
    method: "POST",
    endpoint: "/api/projects/createProject",
    description: "Create a new connected project",
    category: "Projects",
  },
  {
    method: "GET",
    endpoint: "/api/projects/{projectId}/api-keys",
    description: "List all API credentials for a project",
    category: "Projects",
  },
  {
    method: "POST",
    endpoint: "/api/projects/{projectId}/api-keys",
    description: "Generate a new API credential (TEST or LIVE)",
    category: "Projects",
  },
  {
    method: "DELETE",
    endpoint: "/api/projects/{projectId}/api-keys/{keyId}",
    description: "Revoke an API credential permanently",
    category: "Projects",
  },
  {
    method: "GET",
    endpoint: "/api/analytics/overview",
    description: "Retrieve API overview metrics for the authenticated user",
    category: "Analytics",
  },
];

const endpointCategoryIcons = {
  Auth: UserRound,
  Projects: FolderKanban,
  Analytics: ChartNoAxesCombined,
};

function ApiEndpoint({ method, endpoint, description, category }) {
  const [copied, setCopied] = useState(false);
  const CategoryIcon = endpointCategoryIcons[category] || KeyRound;

  const handleCopy = async () => {
    const success = await copyToClipboard(endpoint, "Endpoint path");
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article className={`ud-endpoint-card endpoint-${category.toLowerCase()}`}>
      <div className="ud-endpoint-card-heading">
        <span className={`method-badge ${method.toLowerCase()}`}>{method}</span>
        <code className="endpoint-code">{endpoint}</code>
        <button
          type="button"
          className={`copy-btn-mini ${copied ? "copied" : ""}`}
          onClick={handleCopy}
          title={`Copy ${endpoint}`}
          aria-label={`Copy endpoint ${endpoint}`}
        >
          {copied ? <Check size={13} className="copied-text" /> : <Copy size={13} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <div className="ud-endpoint-card-description">
        <span className="endpoint-category-icon" aria-hidden="true">
          <CategoryIcon size={17} />
        </span>
        <span className="endpoint-desc">{description}</span>
      </div>
    </article>
  );
}

export default function ApiIntegration({
  projects = [],
  onProjectsLoaded,
  onAddProject,
}) {
  const { projectId: urlProjectId } = useParams();
  const navigate = useNavigate();

  const baseUrl = useMemo(() => getBackendBaseUrl(), []);

  // Project state
  const [loadingProjects, setLoadingProjects] = useState(projects.length === 0);
  const [projectError, setProjectError] = useState("");
  const [isLoadingSelectedProject, setIsLoadingSelectedProject] = useState(false);
  const [standaloneProject, setStandaloneProject] = useState(null);

  // Credentials state
  const [apiKeys, setApiKeys] = useState([]);
  const [isLoadingKeys, setIsLoadingKeys] = useState(false);
  const [keysError, setKeysError] = useState("");

  // Generation Modal state
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [genEnvironment, setGenEnvironment] = useState("TEST");
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState("");
  // Security requirement: Plaintext secret is stored ONLY in component state during this one-time flow
  const [newlyCreatedKey, setNewlyCreatedKey] = useState(null);

  // Revocation Modal state
  const [keyToRevoke, setKeyToRevoke] = useState(null);
  const [isRevoking, setIsRevoking] = useState(false);
  const [revokeError, setRevokeError] = useState("");

  // Copy tracking for visual feedback
  const [copiedMap, setCopiedMap] = useState({});
  const [endpointSearch, setEndpointSearch] = useState("");
  const [endpointCategory, setEndpointCategory] = useState("All");

  const trackCopy = (id) => {
    setCopiedMap((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedMap((prev) => ({ ...prev, [id]: false }));
    }, 1800);
  };

  // 1. Ensure projects are loaded
  useEffect(() => {
    let isActive = true;

    async function ensureProjects() {
      if (projects.length > 0) {
        setLoadingProjects(false);
        return;
      }

      try {
        setLoadingProjects(true);
        const response = await api.get("/api/projects/getProjects");
        if (isActive && Array.isArray(response.data)) {
          if (onProjectsLoaded) {
            onProjectsLoaded(response.data);
          }
        }
      } catch (err) {
        if (isActive) {
          console.error("Failed to load projects:", err);
          setProjectError("Unable to load projects from workspace.");
        }
      } finally {
        if (isActive) {
          setLoadingProjects(false);
        }
      }
    }

    ensureProjects();

    return () => {
      isActive = false;
    };
  }, [projects.length, onProjectsLoaded]);

  // 2. Identify the active project from URL or fallback
  const currentProject = useMemo(() => {
    if (urlProjectId) {
      const match = projects.find(
        (p) => String(getProjectId(p)) === String(urlProjectId)
      );
      if (match) return match;
      if (standaloneProject && String(getProjectId(standaloneProject)) === String(urlProjectId)) {
        return standaloneProject;
      }
      return null;
    }
    return projects[0] || null;
  }, [urlProjectId, projects, standaloneProject]);

  // 3. If URL has a projectId not present in the current projects list, attempt fetching single project
  useEffect(() => {
    let isActive = true;

    async function fetchSingleProject() {
      if (!urlProjectId || loadingProjects) {
        setIsLoadingSelectedProject(false);
        return;
      }

      const found = projects.find(
        (p) => String(getProjectId(p)) === String(urlProjectId)
      );

      if (found) {
        setProjectError("");
        setIsLoadingSelectedProject(false);
        return;
      }

      // If projects list has loaded but URL project is not in it
      if (projects.length > 0) {
        setIsLoadingSelectedProject(true);
        try {
          const res = await api.get("/api/projects/getProject", {
            params: { ProjectId: urlProjectId },
          });
          if (isActive && res.data) {
            const normalized = {
              id: Number(urlProjectId),
              projectName: res.data.projectName,
              projectDescription: res.data.projectDescription,
              status: res.data.status,
              createdAt: res.data.createdAt,
            };
            setStandaloneProject(normalized);
            setProjectError("");
          }
        } catch (err) {
          if (isActive) {
            if (err.response?.status === 403) {
              setProjectError("You do not have permission to access this project.");
            } else if (err.response?.status === 404) {
              setProjectError(`Project #${urlProjectId} not found.`);
            } else {
              setProjectError("Project not found or inaccessible.");
            }
          }
        } finally {
          if (isActive) {
            setIsLoadingSelectedProject(false);
          }
        }
      } else if (!loadingProjects) {
        setProjectError(`Project #${urlProjectId} not found.`);
        setIsLoadingSelectedProject(false);
      }
    }

    fetchSingleProject();

    return () => {
      isActive = false;
    };
  }, [urlProjectId, projects, loadingProjects]);

  // 4. Auto-redirect /user-dashboard/api to /user-dashboard/api/:firstProjectId when available
  useEffect(() => {
    if (!urlProjectId && !loadingProjects && projects.length > 0) {
      const firstId = getProjectId(projects[0]);
      if (firstId) {
        navigate(`/user-dashboard/api/${firstId}`, { replace: true });
      }
    }
  }, [urlProjectId, loadingProjects, projects, navigate]);

  // 5. Fetch API Credentials for the selected project
  // Security & Race condition check: Reset keys immediately when active project changes
  const activeProjectId = getProjectId(currentProject);

  useEffect(() => {
    let isActive = true;

    async function loadCredentials() {
      if (!activeProjectId) {
        setApiKeys([]);
        setIsLoadingKeys(false);
        return;
      }

      // Clear immediately to prevent showing previous project's keys
      setApiKeys([]);
      setIsLoadingKeys(true);
      setKeysError("");

      try {
        const data = await getApiKeys(activeProjectId);
        if (isActive) {
          setApiKeys(data);
        }
      } catch (err) {
        if (isActive) {
          console.error("Error fetching API keys:", err);
          if (err.response?.status === 401) {
            setKeysError("Your session has expired. Please log in again.");
          } else if (err.response?.status === 403) {
            setKeysError("You do not have permission to access credentials for this project.");
          } else if (err.response?.status === 404) {
            setKeysError("Project not found.");
          } else if (err.response?.status >= 500) {
            setKeysError("Unexpected backend server error. Please try again later.");
          } else {
            setKeysError(
              err.response?.data?.message ||
                err.message ||
                "Failed to fetch API credentials."
            );
          }
        }
      } finally {
        if (isActive) {
          setIsLoadingKeys(false);
        }
      }
    }

    loadCredentials();

    return () => {
      isActive = false;
    };
  }, [activeProjectId]);

  // Project selector change handler
  const handleProjectSelectChange = (newProjId) => {
    navigate(`/user-dashboard/api/${newProjId}`);
  };

  // Generate Credentials submit
  const handleGenerateApiKey = async (e) => {
    e.preventDefault();
    if (!activeProjectId || isGenerating) return;

    setIsGenerating(true);
    setGenError("");

    try {
      const response = await generateApiKey(activeProjectId, genEnvironment);
      // Store in one-time display state
      setNewlyCreatedKey(response);
      showNotification(
        "success",
        `API key for ${genEnvironment} generated successfully!`
      );

      // Refresh list in background
      try {
        const updated = await getApiKeys(activeProjectId);
        setApiKeys(updated);
      } catch (refreshErr) {
        console.error("Unable to refresh keys after creation:", refreshErr);
      }
    } catch (err) {
      console.error("Generation error:", err);
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Failed to generate API credentials.";
      setGenError(msg);
      showNotification("error", msg);
    } finally {
      setIsGenerating(false);
    }
  };

  // Close generation modal and purge plaintext secret from temporary state
  const handleCloseGenerateModal = () => {
    setShowGenerateModal(false);
    setNewlyCreatedKey(null);
    setGenError("");
    setGenEnvironment("TEST");
  };

  // Revoke credentials submit
  const handleConfirmRevoke = async () => {
    if (!keyToRevoke || !activeProjectId || isRevoking) return;

    setIsRevoking(true);
    setRevokeError("");

    try {
      await revokeApiKey(activeProjectId, keyToRevoke.id);
      showNotification("success", "API credential revoked successfully.");
      setKeyToRevoke(null);

      // Refresh credentials list
      const updated = await getApiKeys(activeProjectId);
      setApiKeys(updated);
    } catch (err) {
      console.error("Revoke error:", err);
      const msg =
        err.response?.data?.message ||
        err.message ||
        "Failed to revoke API credential.";
      setRevokeError(msg);
      showNotification("error", msg);
    } finally {
      setIsRevoking(false);
    }
  };

  // Format date helper
  const formatDate = (isoString) => {
    if (!isoString) return "Never";
    try {
      return new Intl.DateTimeFormat("en", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(isoString));
    } catch {
      return isoString;
    }
  };

  const projectName = currentProject?.projectName || currentProject?.name || "Selected Project";
  const projectStatus = normalizeProjectStatus(currentProject?.status);
  const isProjectActive = projectStatus === "Active";
  const filteredEndpoints = useMemo(() => {
    const searchTerm = endpointSearch.trim().toLowerCase();
    return BACKEND_ENDPOINTS.filter((item) => {
      const matchesCategory =
        endpointCategory === "All" || item.category === endpointCategory;
      const matchesSearch =
        !searchTerm ||
        `${item.method} ${item.endpoint} ${item.description} ${item.category}`
          .toLowerCase()
          .includes(searchTerm);
      return matchesCategory && matchesSearch;
    });
  }, [endpointSearch, endpointCategory]);

  return (
    <div className="ud-content animate-fade-in">
      <AnimatedBackground variant="network" />

      {/* Page Header */}
      <div className="ud-page-actions ud-api-page-header">
        <div>
          <h2>API &amp; Integration</h2>
          <p>Generate credentials and integrate Solom Auth into your frontend/backend.</p>
        </div>

        {/* Project Selector */}
        {projects.length > 0 && (
          <div className="btn-row-flex">
            <select
              id="project-selector-dropdown"
              className="ud-select-modern"
              value={activeProjectId || ""}
              onChange={(e) => handleProjectSelectChange(e.target.value)}
              aria-label="Select project for API integration"
            >
              {projects.map((p) => {
                const id = getProjectId(p);
                return (
                  <option key={id} value={id}>
                    {p.projectName || p.name || `Project #${id}`}
                  </option>
                );
              })}
            </select>
          </div>
        )}
      </div>

      {/* Project loading / error handling */}
      {loadingProjects || isLoadingSelectedProject ? (
        <div className="ud-panel ud-loading-state glass-panel" role="status">
          <Loader2 size={24} className="ud-spinner-icon" />
          <span>Loading workspace projects...</span>
        </div>
      ) : projectError ? (
        <div className="ud-panel ud-error-state glass-panel" role="alert">
          <ShieldAlert size={36} color="#ef4444" />
          <h3>Access Error</h3>
          <p>{projectError}</p>
          <div className="btn-row-flex" style={{ marginTop: "12px" }}>
            <button
              className="ud-secondary-button"
              type="button"
              onClick={() => navigate("/user-dashboard/projects")}
            >
              Back to Projects
            </button>
            {projects.length > 0 && (
              <button
                className="ud-primary-button glow-btn"
                type="button"
                onClick={() => navigate(`/user-dashboard/api/${getProjectId(projects[0])}`)}
              >
                Go to First Project
              </button>
            )}
          </div>
        </div>
      ) : !currentProject ? (
        /* Empty state: No projects in user account */
        <div className="ud-panel ud-empty-state glass-panel">
          <Layers size={42} className="empty-icon" />
          <h3>No Projects Found</h3>
          <p>You need to create a project first before generating API credentials.</p>
          {onAddProject && (
            <button
              id="btn-create-project-empty"
              className="ud-primary-button glow-btn"
              type="button"
              onClick={onAddProject}
              style={{ marginTop: "12px" }}
            >
              <Plus size={16} /> Create Project
            </button>
          )}
        </div>
      ) : (
        /* Main Layout */
        <>
          <div className="ud-api-layout">
            {/* Authentication Credentials Card */}
            <section className="ud-panel glass-panel" aria-labelledby="creds-title">
              <div className="ud-panel-header">
                <div>
                  <h3 id="creds-title">Authentication Credentials</h3>
                  <p>
                    API keys for <strong>{projectName}</strong>
                  </p>
                </div>
                <div className="ud-panel-header-actions">
                  <span className={`ud-status ${isProjectActive ? "active" : "inactive"}`}>
                    ● {projectStatus}
                  </span>
                  <button
                    id="btn-generate-key-header"
                    className="ud-primary-button glow-btn"
                    type="button"
                    style={{ padding: "6px 14px", fontSize: "0.78rem" }}
                    onClick={() => setShowGenerateModal(true)}
                  >
                    <Plus size={14} />
                    <span>New Key</span>
                  </button>
                </div>
              </div>

              {/* API Base URL Row */}
              <div className="ud-api-row">
                <div className="ud-api-row-info">
                  <span className="ud-api-row-label">API Base URL</span>
                  <code>{baseUrl}</code>
                </div>
                <button
                  id="btn-copy-base-url"
                  className={`copy-button ${copiedMap["base-url"] ? "copied" : ""}`}
                  type="button"
                  onClick={async () => {
                    const ok = await copyToClipboard(baseUrl, "API Base URL");
                    if (ok) trackCopy("base-url");
                  }}
                  title="Copy API Base URL"
                  aria-label="Copy API Base URL"
                >
                  {copiedMap["base-url"] ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedMap["base-url"] ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Credentials Section Body */}
              {isLoadingKeys ? (
                <div className="ud-loading-state" style={{ padding: "40px 10px" }} role="status">
                  <Loader2 size={22} className="ud-spinner-icon" />
                  <span>Fetching credentials for {projectName}...</span>
                </div>
              ) : keysError ? (
                <div className="ud-form-error" role="alert" style={{ marginTop: "16px" }}>
                  <p>{keysError}</p>
                  <button
                    className="ud-secondary-button"
                    type="button"
                    style={{ marginTop: "8px", fontSize: "0.76rem", padding: "4px 10px" }}
                    onClick={() => {
                      if (activeProjectId) {
                        setIsLoadingKeys(true);
                        setKeysError("");
                        getApiKeys(activeProjectId)
                          .then(setApiKeys)
                          .catch((err) => setKeysError(err.message || "Failed to load credentials"))
                          .finally(() => setIsLoadingKeys(false));
                      }
                    }}
                  >
                    Retry
                  </button>
                </div>
              ) : apiKeys.length === 0 ? (
                /* Empty state: No credentials exist for this project */
                <div
                  className="ud-empty-state"
                  style={{
                    padding: "36px 16px",
                    background: "rgba(255, 255, 255, 0.02)",
                    borderRadius: "var(--radius-md)",
                    border: "1px dashed var(--border-glass-light)",
                    marginTop: "16px",
                  }}
                >
                  <KeyRound size={32} style={{ color: "var(--primary-accent)", marginBottom: "8px" }} />
                  <h4 style={{ color: "#ffffff", margin: "0 0 6px 0", fontSize: "1.05rem" }}>
                    No API Credentials Yet
                  </h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", maxWidth: "340px", margin: "0 auto 18px" }}>
                    Generate API credentials for <strong>{projectName}</strong> to begin authenticating requests from your frontend or backend.
                  </p>
                  <button
                    id="btn-generate-key-empty"
                    className="ud-primary-button glow-btn"
                    type="button"
                    onClick={() => setShowGenerateModal(true)}
                  >
                    <Plus size={16} />
                    <span>Generate API Credentials</span>
                  </button>
                </div>
              ) : (
                /* Credentials exist: List all credentials */
                <div className="ud-credentials-list" aria-label="Project credentials list">
                  {apiKeys.map((cred) => {
                    const isRevoked = cred.status === "REVOKED";
                    const isLive = cred.environment === "LIVE";
                    const keyId = cred.id;

                    return (
                      <article
                        key={keyId}
                        className={`ud-credential-item ${isRevoked ? "revoked" : ""}`}
                      >
                        <div className="ud-credential-header">
                          <div className="ud-credential-badges">
                            <span className={`env-badge ${isLive ? "live" : "test"}`}>
                              {cred.environment || "TEST"}
                            </span>
                            <span className={`ud-status ${isRevoked ? "inactive" : "active"}`}>
                              ● {isRevoked ? "Revoked" : "Active"}
                            </span>
                          </div>

                          {!isRevoked ? (
                            <button
                              id={`btn-revoke-key-${keyId}`}
                              type="button"
                              className="ud-danger-button-sm"
                              onClick={() => {
                                setRevokeError("");
                                setKeyToRevoke(cred);
                              }}
                              title="Revoke this API Key"
                            >
                              <Trash2 size={13} />
                              <span>Revoke</span>
                            </button>
                          ) : (
                            <span className="ud-revoked-badge">
                              ● Revoked Key
                            </span>
                          )}
                        </div>

                        {/* Masked API Key Row */}
                        <div className="ud-api-row" style={{ padding: "8px 0" }}>
                          <div className="ud-api-row-info">
                            <span className="ud-api-row-label">API Key (Public Client ID)</span>
                            <div className="ud-api-row-value">
                              <code>{cred.apiKey}</code>
                            </div>
                          </div>
                          <button
                            id={`btn-copy-key-${keyId}`}
                            className={`copy-button ${copiedMap[`key-${keyId}`] ? "copied" : ""}`}
                            type="button"
                            onClick={async () => {
                              const ok = await copyToClipboard(cred.apiKey, "API Key");
                              if (ok) trackCopy(`key-${keyId}`);
                            }}
                            title="Copy masked API Key"
                          >
                            {copiedMap[`key-${keyId}`] ? <Check size={14} /> : <Copy size={14} />}
                            <span>{copiedMap[`key-${keyId}`] ? "Copied" : "Copy"}</span>
                          </button>
                        </div>

                        {/* Secret Information Row */}
                        <div className="ud-api-row" style={{ padding: "8px 0" }}>
                          <div className="ud-api-row-info">
                            <span className="ud-api-row-label">API Secret Key</span>
                            <div className="ud-api-row-value">
                              <code style={{ color: "var(--text-subtle)", borderColor: "var(--border-glass)" }}>
                                ••••••••••••••••••••••••••••••••
                              </code>
                            </div>
                          </div>
                          <span
                            style={{
                              fontSize: "0.74rem",
                              color: "var(--text-subtle)",
                              fontStyle: "italic",
                              textAlign: "right",
                            }}
                          >
                            Encrypted with BCrypt on server
                          </span>
                        </div>

                        {/* Metadata row */}
                        <div className="ud-credential-meta">
                          <span>
                            Created: <strong>{formatDate(cred.createdAt)}</strong>
                          </span>
                          <span>
                            Last used: <strong>{cred.lastUsedAt ? formatDate(cred.lastUsedAt) : "Never"}</strong>
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Available REST Endpoints Section */}
            <section className="ud-panel glass-panel" aria-labelledby="endpoints-title">
              <div className="ud-panel-header">
                <div>
                  <h3 id="endpoints-title">Available REST Endpoints</h3>
                  <p>Verified backend endpoints implemented on Spring Boot.</p>
                </div>
              </div>
              <label className="ud-endpoint-search">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  value={endpointSearch}
                  onChange={(event) => setEndpointSearch(event.target.value)}
                  placeholder="Search endpoints..."
                  aria-label="Search endpoints"
                />
              </label>
              <div
                className="ud-endpoint-filters"
                role="group"
                aria-label="Filter endpoints by category"
              >
                {["All", "Auth", "Projects", "Analytics"].map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`ud-endpoint-filter ${endpointCategory === category ? "active" : ""}`}
                    aria-pressed={endpointCategory === category}
                    onClick={() => setEndpointCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="endpoints-list">
                {filteredEndpoints.map((item) => (
                  <ApiEndpoint
                    key={`${item.method}-${item.endpoint}`}
                    method={item.method}
                    endpoint={item.endpoint}
                    description={item.description}
                    category={item.category}
                  />
                ))}
                {filteredEndpoints.length === 0 && (
                  <p className="ud-endpoint-empty" role="status">
                    No endpoints match your search.
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* Integration Example Section */}
          <section className="ud-panel glass-panel" aria-labelledby="integration-title">
            <div className="ud-panel-header">
              <div>
                <h3 id="integration-title">Integration Example</h3>
                <p>Calling Solom Services REST APIs from your application.</p>
              </div>
              <div className="code-tabs">
                <button className="code-tab active" type="button">
                  <Terminal size={14} /> JavaScript / Fetch
                </button>
              </div>
            </div>
            <pre className="ud-code-block">{`// 1. Authenticate user to obtain JWT token
const authResponse = await fetch("${baseUrl}/api/users/login-user", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email: "user@example.com",
    password: "your_secure_password"
  })
});

const authData = await authResponse.json();
const token = authData.token;

// 2. Access secured project APIs with Authorization header
const projectResponse = await fetch("${baseUrl}/api/projects/${activeProjectId || "{projectId}"}/api-keys", {
  method: "GET",
  headers: {
    "Authorization": \`Bearer \${token}\`,
    "Content-Type": "application/json"
  }
});

const credentials = await projectResponse.json();
console.log("Active credentials:", credentials);`}</pre>
          </section>
        </>
      )}

      {/* =========================================================
          GENERATE API CREDENTIALS MODAL
      ========================================================= */}
      {showGenerateModal && (
        <div
          className="ud-modal-overlay animate-fade-in"
          onMouseDown={(e) => {
            // Only allow background-click close when not generating and not showing one-time secret
            if (e.target === e.currentTarget && !isGenerating && !newlyCreatedKey) {
              handleCloseGenerateModal();
            }
          }}
        >
          <div
            className="ud-modal glass-panel animate-scale-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gen-modal-title"
          >
            <div className="ud-modal-glow" aria-hidden="true" />

            {!newlyCreatedKey ? (
              /* Phase 1: Environment Selection Form */
              <form onSubmit={handleGenerateApiKey}>
                <div className="ud-modal-header">
                  <div className="ud-modal-title-group">
                    <div className="ud-modal-icon-badge">
                      <KeyRound size={22} />
                    </div>
                    <div>
                      <span className="ud-eyebrow">API CREDENTIALS</span>
                      <h2 id="gen-modal-title">Generate API Key</h2>
                      <p className="modal-description">
                        Create API credentials for <strong>{projectName}</strong>.
                      </p>
                    </div>
                  </div>
                  <button
                    className="ud-close-btn"
                    type="button"
                    onClick={handleCloseGenerateModal}
                    disabled={isGenerating}
                    aria-label="Close dialog"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="ud-form-group">
                  <label style={{ fontSize: "0.85rem", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>
                    Select Environment
                  </label>
                  <div className="env-choice-grid">
                    <div
                      id="btn-env-test"
                      className={`env-choice-card ${genEnvironment === "TEST" ? "selected" : ""}`}
                      onClick={() => !isGenerating && setGenEnvironment("TEST")}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="env-choice-header">
                        <strong>TEST Environment</strong>
                        <span className="env-badge test">TEST</span>
                      </div>
                      <p>Sandbox for development, testing, and staging integrations.</p>
                    </div>

                    <div
                      id="btn-env-live"
                      className={`env-choice-card ${genEnvironment === "LIVE" ? "selected" : ""}`}
                      onClick={() => !isGenerating && setGenEnvironment("LIVE")}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="env-choice-header">
                        <strong>LIVE Environment</strong>
                        <span className="env-badge live">LIVE</span>
                      </div>
                      <p>Production environment for live application traffic.</p>
                    </div>
                  </div>
                </div>

                {genError && (
                  <div className="ud-form-error" role="alert">
                    {genError}
                  </div>
                )}

                <div className="modal-actions">
                  <button
                    className="ud-secondary-button"
                    type="button"
                    onClick={handleCloseGenerateModal}
                    disabled={isGenerating}
                  >
                    Cancel
                  </button>
                  <button
                    id="btn-submit-generate-key"
                    className="ud-primary-button glow-btn"
                    type="submit"
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 size={16} className="ud-spinner-icon" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <KeyRound size={16} />
                        <span>Generate {genEnvironment} Key</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              /* Phase 2: One-time Plaintext Secret Reveal */
              <div>
                <div className="ud-modal-header">
                  <div className="ud-modal-title-group">
                    <div className="ud-modal-icon-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10b981", borderColor: "rgba(16, 185, 129, 0.3)" }}>
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <span className="ud-eyebrow" style={{ color: "#10b981" }}>SUCCESSFULLY CREATED</span>
                      <h2 id="gen-modal-title">Save Your Credentials</h2>
                      <p className="modal-description">
                        API credentials for <strong>{projectName}</strong> ({newlyCreatedKey.environment})
                      </p>
                    </div>
                  </div>
                </div>

                {/* Critical Security Warning Banner */}
                <div className="ud-warning-box">
                  <AlertTriangle size={20} className="warning-icon" />
                  <div>
                    <strong>Important: Copy your API Secret Key now!</strong>
                    <p>
                      For security reasons, Solom Services only stores a one-way BCrypt hash of your secret.
                      This secret key will <strong>NEVER</strong> be displayed again. If you lose it, you will need to revoke this credential and generate a new one.
                    </p>
                  </div>
                </div>

                {/* Plaintext Secret & Key Reveal Box */}
                <div className="secret-reveal-box">
                  {/* API Key */}
                  <div className="secret-reveal-field">
                    <label>API Key (Public ID)</label>
                    <div className="secret-value-row">
                      <code>{newlyCreatedKey.apiKey}</code>
                      <button
                        id="btn-copy-new-key"
                        className={`copy-button ${copiedMap["new-key"] ? "copied" : ""}`}
                        type="button"
                        onClick={async () => {
                          const ok = await copyToClipboard(newlyCreatedKey.apiKey, "API Key");
                          if (ok) trackCopy("new-key");
                        }}
                      >
                        {copiedMap["new-key"] ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedMap["new-key"] ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                  </div>

                  {/* API Secret Key */}
                  <div className="secret-reveal-field">
                    <label>API Secret Key (One-time reveal)</label>
                    <div className="secret-value-row highlight">
                      <code>{newlyCreatedKey.apiSecret}</code>
                      <button
                        id="btn-copy-new-secret"
                        className={`copy-button glow-btn ${copiedMap["new-secret"] ? "copied" : ""}`}
                        type="button"
                        onClick={async () => {
                          const ok = await copyToClipboard(newlyCreatedKey.apiSecret, "API Secret Key");
                          if (ok) trackCopy("new-secret");
                        }}
                      >
                        {copiedMap["new-secret"] ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedMap["new-secret"] ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="modal-actions">
                  <button
                    id="btn-close-success-modal"
                    className="ud-primary-button glow-btn"
                    type="button"
                    onClick={handleCloseGenerateModal}
                    style={{ width: "100%" }}
                  >
                    <Check size={16} />
                    <span>I have saved my secret key securely</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
          REVOKE CONFIRMATION MODAL
      ========================================================= */}
      {keyToRevoke && (
        <div
          className="ud-modal-overlay animate-fade-in"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isRevoking) {
              setKeyToRevoke(null);
            }
          }}
        >
          <div className="ud-modal glass-panel animate-scale-in" role="dialog" aria-modal="true">
            <div className="ud-modal-glow" aria-hidden="true" />
            <div className="ud-modal-header">
              <div className="ud-modal-title-group">
                <div className="ud-modal-icon-badge danger">
                  <AlertTriangle size={22} />
                </div>
                <div>
                  <span className="ud-eyebrow" style={{ color: "#ef4444" }}>DANGER ZONE</span>
                  <h2>Revoke API Credential</h2>
                  <p className="modal-description">
                    Are you sure you want to revoke the <strong>{keyToRevoke.environment}</strong> credential ({keyToRevoke.apiKey})?
                  </p>
                </div>
              </div>
              <button
                className="ud-close-btn"
                type="button"
                onClick={() => setKeyToRevoke(null)}
                disabled={isRevoking}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>

            <div className="ud-warning-box" style={{ background: "rgba(239, 68, 68, 0.1)", borderColor: "rgba(239, 68, 68, 0.3)" }}>
              <ShieldAlert size={20} color="#ef4444" className="warning-icon" />
              <div>
                <strong style={{ color: "#ef4444" }}>Immediate Service Disruption</strong>
                <p>
                  Any applications or scripts using this credential will immediately be rejected with 401/403 errors. This action cannot be reversed.
                </p>
              </div>
            </div>

            {revokeError && (
              <div className="ud-form-error" role="alert">
                {revokeError}
              </div>
            )}

            <div className="modal-actions">
              <button
                className="ud-secondary-button"
                type="button"
                onClick={() => setKeyToRevoke(null)}
                disabled={isRevoking}
              >
                Cancel
              </button>
              <button
                id="btn-confirm-revoke"
                className="ud-danger-button"
                type="button"
                onClick={handleConfirmRevoke}
                disabled={isRevoking}
              >
                {isRevoking ? (
                  <>
                    <Loader2 size={16} className="ud-spinner-icon" />
                    <span>Revoking...</span>
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    <span>Revoke Credential</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}