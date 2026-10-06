import { useEffect, useState } from "react";
import api from "../../../api";

export default function ProjectsPage({
  projects,
  onSelectProject,
  onAddProject,
  onProjectsLoaded,
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadProjects() {
      try {
        const response = await api.get("/api/projects/getProject");

        if (isActive && Array.isArray(response.data)) {
          onProjectsLoaded(response.data);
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

  return (
    <div className="ud-content">
      <div className="ud-page-actions">
        <div>
          <h2>Your Projects</h2>
          <p>Manage applications using your authentication service.</p>
        </div>
        <button className="ud-primary-button" type="button" onClick={onAddProject}>
          + Add Project
        </button>
      </div>

      {isLoading ? (
        <div className="ud-panel ud-loading-state" role="status">
          <span className="ud-spinner" aria-hidden="true" />
          Loading projects...
        </div>
      ) : errorMessage ? (
        <div className="ud-panel ud-error-state" role="alert">
          {errorMessage}
        </div>
      ) : projects.length === 0 ? (
        <div className="ud-panel ud-empty-state">No projects yet. Create a project to get started.</div>
      ) : (
        <div className="ud-project-grid large">
          {projects.map((project) => (
            <article className="ud-project-card large-card" key={project.id}>
              <div className="ud-project-top">
                <div className="ud-project-logo">{project.projectName.charAt(0)}</div>
                <span className="ud-status active">● {project.status}</span>
              </div>
              <h4>{project.projectName}</h4>
              <p>{project.projectDescription || "No description provided."}</p>
              <div className="ud-project-stat-row">
                <div><span>Status</span><strong className="green-text">● {project.status}</strong></div>
              </div>
              <div className="ud-card-actions">
                <button type="button" onClick={() => onSelectProject(project, "api")}>API</button>
                <button type="button" onClick={() => onSelectProject(project, "users")}>Users</button>
                <button type="button" onClick={() => onSelectProject(project, "auth-page")}>Auth Page</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}