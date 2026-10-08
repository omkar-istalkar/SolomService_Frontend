import { useState } from "react";
import { downloadUsers } from "./downloadUsers";
import { Download, FileSpreadsheet, FileJson, CheckCircle2 } from "lucide-react";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";

export default function ExportDataPage({ projects, users }) {
  const [projectId, setProjectId] = useState(String(projects[0]?.id ?? ""));
  const [format, setFormat] = useState("csv");
  const [exportedAt, setExportedAt] = useState(null);

  const selectedProject = projects.find((project) => project.id === Number(projectId)) || projects[0];
  const projectUsers = users.filter((user) => user.project === selectedProject?.name);

  function handleExport() {
    if (!selectedProject) return;
    downloadUsers(
      projectUsers,
      format,
      `${selectedProject.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-users`
    );
    setExportedAt(new Date().toLocaleTimeString());
  }

  return (
    <div className="ud-content animate-fade-in">
      <AnimatedBackground variant="data-flow" />

      <div className="ud-page-actions">
        <div>
          <h2>Export User Data</h2>
          <p>Download user database records for offline backup or migration.</p>
        </div>
      </div>

      <div className="ud-export-grid">
        <section className="ud-panel glass-panel">
          <h3>Export Configuration</h3>
          <p>Select target project and export file format.</p>

          <div className="setting-group">
            <label htmlFor="ud-export-project">Target Project</label>
            <select
              id="ud-export-project"
              className="ud-input"
              value={projectId}
              onChange={(event) => setProjectId(event.target.value)}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="setting-group">
            <label htmlFor="ud-export-format">Export Format</label>
            <select
              id="ud-export-format"
              className="ud-input"
              value={format}
              onChange={(event) => setFormat(event.target.value)}
            >
              <option value="csv">CSV Spreadsheet (.csv)</option>
              <option value="json">JSON Dataset (.json)</option>
            </select>
          </div>

          <button
            className="ud-primary-button full glow-btn"
            type="button"
            onClick={handleExport}
            disabled={!selectedProject}
          >
            <Download size={18} />
            <span>Export {projectUsers.length} Users</span>
          </button>

          {exportedAt && (
            <div className="export-status-toast" role="status">
              <CheckCircle2 size={16} className="text-emerald" />
              <span>Export downloaded successfully at {exportedAt}.</span>
            </div>
          )}
        </section>

        <section className="ud-panel glass-panel">
          <div className="ud-panel-header">
            <div>
              <h3>Export Summary</h3>
              <p>Current selection details</p>
            </div>
          </div>
          {selectedProject ? (
            <div className="export-preview-card">
              <div className="export-file-badge">
                {format === "csv" ? <FileSpreadsheet size={28} /> : <FileJson size={28} />}
              </div>
              <div className="export-preview-info">
                <strong>{selectedProject.name}</strong>
                <span>
                  {projectUsers.length} total user records · {format.toUpperCase()} format
                </span>
              </div>
            </div>
          ) : (
            <p>No project available to export.</p>
          )}
        </section>
      </div>
    </div>
  );
}