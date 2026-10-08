import { useEffect, useState } from "react";
import api from "../../../api";
import {
  Plus,
  KeyRound,
  Users,
  ShieldCheck,
  Layers,
  Loader2,
  Power,
  Pencil,
  Trash2,
  AlertTriangle,
  X,
  CheckCircle2,
} from "lucide-react";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";

const getProjectId = (project) =>
  project?.id ?? project?.projectId ?? project?._id ?? null;

const normalizeProjectStatus = (status) => {
  if (typeof status === "boolean") {
    return status ? "Active" : "Inactive";
  }

  return status || "Active";
};

const normalizeProject = (project) => ({
  ...project,
  id: getProjectId(project),
  status: normalizeProjectStatus(project?.status),
});

export default function ProjectsPage({
  projects,
  onSelectProject,
  onAddProject,
  onProjectsLoaded,
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [projectToEdit, setProjectToEdit] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStatus, setEditStatus] = useState("Active");
  const [isSaving, setIsSaving] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadProjects() {
      try {
        const response = await api.get("/api/projects/getProjects");

        if (isActive && Array.isArray(response.data)) {
          onProjectsLoaded(response.data.map(normalizeProject));
        } else if (isActive) {
          setErrorMessage("The projects service returned an unexpected response.");
        }
      } catch (error) {
        if (isActive) {
          setErrorMessage(
            error.response?.data?.message || error.message || "Unable to load projects."
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      isActive = false;
    };
  }, [onProjectsLoaded]);

  const showFeedback = (msg) => {
    setFeedbackMessage(msg);
    setTimeout(() => {
      setFeedbackMessage("");
    }, 4000);
  };

  const handleToggleStatus = async (project, e) => {
    e.stopPropagation();
    const currentStatus = normalizeProjectStatus(project.status);
    const nextStatus = currentStatus === "Active" ? "Inactive" : "Active";
    const projectId = getProjectId(project);
    const projectName = project.projectName || "Project";

    if (!projectId) {
      setErrorMessage("This project does not have a valid ID.");
      return;
    }

    const previousProjects = projects;

    try {
      await api.post("/api/projects/updateProject", {
        projectId,
        projectName: project.projectName,
        projectDescription: project.projectDescription || "",
        projectStatus: String(nextStatus === "Active"),
      });

      const response = await api.get("/api/projects/getProjects");
      if (Array.isArray(response.data)) {
        onProjectsLoaded(response.data.map(normalizeProject));
      }

      showFeedback(`Project "${projectName}" status updated to ${nextStatus}.`);
    } catch (error) {
      onProjectsLoaded(previousProjects);
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to update the project status."
      );
    }
  };

  const openEditModal = (project) => {
    setProjectToEdit(project);
    setEditName(project.projectName || "");
    setEditDescription(project.projectDescription || "");
    setEditStatus(normalizeProjectStatus(project.status));
    setErrorMessage("");
  };

  const handleSaveProject = async (event) => {
    event.preventDefault();

    if (!projectToEdit) return;

    const projectId = getProjectId(projectToEdit);
    const trimmedName = editName.trim();

    if (!projectId) {
      setErrorMessage("This project does not have a valid ID.");
      return;
    }

    if (!trimmedName) {
      setErrorMessage("Project name is required.");
      return;
    }

    setIsSaving(true);
    setErrorMessage("");

    try {
      await api.post("/api/projects/updateProject", {
        projectId: String(projectId),
        projectName: trimmedName,
        projectDescription: editDescription.trim(),
        projectStatus: String(editStatus === "Active"),
      });

      const response = await api.get("/api/projects/getProjects");
      if (Array.isArray(response.data)) {
        onProjectsLoaded(response.data.map(normalizeProject));
      }

      showFeedback(`Project "${trimmedName}" updated successfully.`);
      setProjectToEdit(null);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to update the project."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!projectToDelete) return;
    setIsDeleting(true);

    const targetProject = projectToDelete;
    const projectId = getProjectId(targetProject);
    const projectName = targetProject.projectName || "Project";

    if (!projectId) {
      setErrorMessage("This project does not have a valid ID.");
      setIsDeleting(false);
      setProjectToDelete(null);
      return;
    }

    const previousProjects = projects;
    const updatedProjects = projects.filter(
      (project) => getProjectId(project) !== projectId
    );

    onProjectsLoaded(updatedProjects);

    try {
      await api.get("/api/projects/deleteProject", {
        params: { projectId },
      });
      setIsDeleting(false);
      setProjectToDelete(null);
      showFeedback(`Project "${projectName}" deleted successfully.`);
    } catch (error) {
      onProjectsLoaded(previousProjects);
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to delete the project."
      );
      setIsDeleting(false);
      setProjectToDelete(null);
    }
  };

  return (
    <div className="ud-content animate-fade-in">
      <AnimatedBackground variant="geometry" />

      <div className="ud-page-actions">
        <div>
          <h2>Your Connected Projects</h2>
          <p>Manage applications using your centralized authentication service.</p>
        </div>
        <button className="ud-primary-button glow-btn" type="button" onClick={onAddProject}>
          <Plus size={18} />
          <span>Add Project</span>
        </button>
      </div>

      {feedbackMessage && (
        <div className="ud-toast-notification glass-panel animate-fade-in">
          <CheckCircle2 size={18} className="toast-icon" />
          <span>{feedbackMessage}</span>
          <button type="button" onClick={() => setFeedbackMessage("")} className="toast-close">
            <X size={14} />
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="ud-panel ud-loading-state glass-panel" role="status">
          <Loader2 size={24} className="ud-spinner-icon" />
          <span>Fetching your workspace projects...</span>
        </div>
      ) : errorMessage ? (
        <div className="ud-panel ud-error-state glass-panel" role="alert">
          <p>{errorMessage}</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="ud-panel ud-empty-state glass-panel">
          <Layers size={42} className="empty-icon" />
          <h3>No projects found</h3>
          <p>Create your first project to connect an application to Solom Services.</p>
          <button className="ud-primary-button glow-btn" type="button" onClick={onAddProject}>
            <Plus size={16} /> Create Project
          </button>
        </div>
      ) : (
        <div className="ud-project-grid large">
          {projects.map((project) => {
            const normalizedProject = normalizeProject(project);
            const isInactive = normalizedProject.status === "Inactive";
            const projectKey = getProjectId(normalizedProject) || normalizedProject.projectName;

            return (
              <article
                className="ud-project-card large-card glass-panel glass-panel-hover"
                key={projectKey}
              >
                <div className="ud-project-top">
                  <div className="ud-project-logo">
                    {(normalizedProject.projectName || "P").charAt(0).toUpperCase()}
                  </div>
                  <span className={`ud-status ${isInactive ? "inactive" : "active"}`}>
                    ● {normalizedProject.status}
                  </span>
                </div>

                <h4>{normalizedProject.projectName}</h4>
                <p>{normalizedProject.projectDescription || "No description provided for this project."}</p>

                <div className="ud-project-stat-row">
                  <div>
                    <span>Status</span>
                    <strong className={isInactive ? "red-text" : "green-text"}>
                      ● {normalizedProject.status}
                    </strong>
                  </div>
                  <div>
                    <span>Created</span>
                    <strong>{normalizedProject.createdAt || "Recently"}</strong>
                  </div>
                  <div>
                    <span>Updated</span>
                    <strong>
                      {normalizedProject.updatedAt
                        ? new Intl.DateTimeFormat("en", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }).format(new Date(normalizedProject.updatedAt))
                        : "Not yet"}
                    </strong>
                  </div>
                </div>

                <div className="ud-card-actions">
                  <button type="button" onClick={() => onSelectProject(project, "api")}>
                    <KeyRound size={14} /> API Keys
                  </button>
                  <button type="button" onClick={() => onSelectProject(project, "users")}>
                    <Users size={14} /> Users
                  </button>
                  <button type="button" onClick={() => onSelectProject(project, "auth-page")}>
                    <ShieldCheck size={14} /> Auth Form
                  </button>
                </div>

                <div className="ud-card-management-actions">
                  <button
                    type="button"
                    className={`ud-status-toggle-btn ${isInactive ? "activate" : "deactivate"}`}
                    onClick={(e) => handleToggleStatus(project, e)}
                    title={isInactive ? "Activate Project" : "Deactivate Project"}
                  >
                    <Power size={13} />
                    <span>{isInactive ? "Activate" : "Deactivate"}</span>
                  </button>
                  <button
                    type="button"
                    className="ud-edit-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(project);
                    }}
                    title="Edit Project"
                  >
                    <Pencil size={13} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="ud-card-delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setProjectToDelete(project);
                    }}
                    title="Delete Project"
                  >
                    <Trash2 size={13} />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Project Modal */}
      {projectToEdit && (
        <div
          className="ud-modal-overlay animate-fade-in"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isSaving) {
              setProjectToEdit(null);
            }
          }}
        >
          <form
            className="ud-modal glass-panel animate-scale-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ud-edit-project-title"
            onSubmit={handleSaveProject}
          >
            <div className="ud-modal-glow" aria-hidden="true" />
            <div className="ud-modal-header">
              <div className="ud-modal-title-group">
                <div className="ud-modal-icon-badge">
                  <Pencil size={22} />
                </div>
                <div>
                  <span className="ud-eyebrow">EDIT APPLICATION</span>
                  <h2 id="ud-edit-project-title">Edit Project</h2>
                  <p className="modal-description">
                    Update the project details used by your authentication integrations.
                  </p>
                </div>
              </div>
              <button
                className="ud-close-btn"
                type="button"
                onClick={() => setProjectToEdit(null)}
                disabled={isSaving}
                aria-label="Close edit dialog"
              >
                <X size={18} />
              </button>
            </div>

            <div className="ud-form-group">
              <label htmlFor="ud-edit-project-name">Project Name</label>
              <input
                id="ud-edit-project-name"
                className="ud-input"
                value={editName}
                onChange={(event) => setEditName(event.target.value)}
                maxLength={80}
                required
                disabled={isSaving}
              />
            </div>

            <div className="ud-form-group">
              <label htmlFor="ud-edit-project-description">Description</label>
              <textarea
                id="ud-edit-project-description"
                className="ud-input textarea"
                value={editDescription}
                onChange={(event) => setEditDescription(event.target.value)}
                maxLength={240}
                rows={3}
                disabled={isSaving}
              />
            </div>

            <div className="ud-form-group">
              <label htmlFor="ud-edit-project-status">Status</label>
              <select
                id="ud-edit-project-status"
                className="ud-input"
                value={editStatus}
                onChange={(event) => setEditStatus(event.target.value)}
                disabled={isSaving}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {errorMessage && (
              <div className="ud-form-error" role="alert">
                {errorMessage}
              </div>
            )}

            <div className="modal-actions">
              <button
                className="ud-secondary-button"
                type="button"
                onClick={() => setProjectToEdit(null)}
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                className="ud-primary-button glow-btn"
                type="submit"
                disabled={isSaving}
              >
                {isSaving ? (
                  <>
                    <Loader2 size={16} className="ud-spinner-icon" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Save Changes</span>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {projectToDelete && (
        <div
          className="ud-modal-overlay animate-fade-in"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isDeleting) setProjectToDelete(null);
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
                  <h2>Delete Project</h2>
                  <p className="modal-description">
                    Are you sure you want to delete <strong>"{projectToDelete.projectName}"</strong>?
                    This will permanently remove all associated API keys and user configs.
                  </p>
                </div>
              </div>
              <button
                className="ud-close-btn"
                type="button"
                onClick={() => setProjectToDelete(null)}
                disabled={isDeleting}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-actions">
              <button
                className="ud-secondary-button"
                type="button"
                onClick={() => setProjectToDelete(null)}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                className="ud-danger-button"
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <Loader2 size={16} className="ud-spinner-icon" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    <span>Delete Project</span>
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