import { useState } from "react";
import { downloadUsers } from "./downloadUsers";

export default function ExportDataPage({ projects, users }) {
  const [projectId, setProjectId] = useState(String(projects[0]?.id ?? ""));
  const [format, setFormat] = useState("csv");
  const [exportedAt, setExportedAt] = useState(null);
  const selectedProject = projects.find((project) => project.id === Number(projectId));
  const projectUsers = users.filter((user) => user.project === selectedProject?.name);

  function handleExport() {
    if (!selectedProject) return;
    downloadUsers(projectUsers, format, `${selectedProject.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-users`);
    setExportedAt(new Date().toLocaleString());
  }

  return (
    <div className="ud-content">
      <div className="ud-page-actions">
        <div><h2>Export Data</h2><p>Download user data for one application.</p></div>
      </div>
      <div className="ud-export-grid">
        <section className="ud-panel">
          <h3>Export Users</h3>
          <p>Select an application and data format.</p>
          <label htmlFor="ud-export-project">Project</label>
          <select id="ud-export-project" className="ud-input" value={projectId} onChange={(event) => setProjectId(event.target.value)}>
            {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
          </select>
          <label htmlFor="ud-export-format">Export Format</label>
          <select id="ud-export-format" className="ud-input" value={format} onChange={(event) => setFormat(event.target.value)}>
            <option value="csv">CSV spreadsheet</option>
            <option value="json">JSON data</option>
          </select>
          <button className="ud-primary-button full" type="button" onClick={handleExport} disabled={!selectedProject}>
            ⇩ Export {projectUsers.length} Users
          </button>
          {exportedAt && <p role="status">Export started at {exportedAt}.</p>}
        </section>
        <section className="ud-panel">
          <div className="ud-panel-header">
            <div><h3>Export Summary</h3><p>Current selection</p></div>
          </div>
          {selectedProject ? (
            <div className="export-history-item">
              <div className="export-file-icon">⇩</div>
              <div><strong>{selectedProject.name}</strong><span>{projectUsers.length} users · {format.toUpperCase()}</span></div>
            </div>
          ) : <p>No project is available to export.</p>}
        </section>
      </div>
    </div>
  );
}