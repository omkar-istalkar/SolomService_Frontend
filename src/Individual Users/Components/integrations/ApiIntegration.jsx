function ApiEndpoint({ method, endpoint, description }) {
  return (
    <div className="ud-endpoint">
      <span className={`method ${method.toLowerCase()}`}>{method}</span>
      <code>{endpoint}</code>
      <span>{description}</span>
      <button type="button" onClick={() => navigator.clipboard?.writeText(endpoint)}>Copy</button>
    </div>
  );
}

export default function ApiIntegration({
  projects,
  selectedProject,
  onSelectProject,
  showApiKey,
  onToggleApiKey,
}) {
  return (
    <div className="ud-content">
      <div className="ud-page-actions">
        <div>
          <h2>API &amp; Integration</h2>
          <p>Generate credentials and connect your application.</p>
        </div>
        <select
          className="ud-select"
          value={selectedProject.id}
          onChange={(event) => onSelectProject(Number(event.target.value))}
          aria-label="Select project for API integration"
        >
          {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
        </select>
      </div>

      <div className="ud-api-layout">
        <section className="ud-panel">
          <div className="ud-panel-header">
            <div><h3>Authentication API</h3><p>Credentials for {selectedProject.name}</p></div>
            <span className="ud-status active">● Active</span>
          </div>
          <div className="ud-api-row">
            <div><span>API Base URL</span><code>https://api.authflow.com/v1</code></div>
            <button className="copy-button" type="button" onClick={() => navigator.clipboard?.writeText("https://api.authflow.com/v1")}>Copy</button>
          </div>
          <div className="ud-api-row">
            <div><span>API Key</span><code>{showApiKey ? "af_live_8f2d9a8c1e..." : "••••••••••••••••••••"}</code></div>
            <button className="copy-button" type="button" onClick={onToggleApiKey}>{showApiKey ? "Hide" : "Reveal"}</button>
          </div>
          <div className="ud-api-row">
            <div><span>API Secret</span><code>••••••••••••••••••••</code></div>
            <button className="copy-button" type="button" disabled>Regenerate</button>
          </div>
        </section>

        <section className="ud-panel">
          <div className="ud-panel-header">
            <div><h3>Available Endpoints</h3><p>Use these endpoints in your application.</p></div>
          </div>
          <ApiEndpoint method="POST" endpoint="/auth/login" description="Authenticate a user" />
          <ApiEndpoint method="POST" endpoint="/auth/register" description="Register a new user" />
          <ApiEndpoint method="GET" endpoint="/users/me" description="Get authenticated user" />
          <ApiEndpoint method="POST" endpoint="/auth/logout" description="Logout user" />
        </section>
      </div>

      <section className="ud-panel">
        <div className="ud-panel-header">
          <div><h3>Integration Example</h3><p>Example login request for your application.</p></div>
          <div className="code-tabs"><button className="selected" type="button">JavaScript</button></div>
        </div>
        <pre className="ud-code-block">{`const response = await fetch("https://api.authflow.com/v1/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json", "X-API-KEY": "YOUR_API_KEY" },
  body: JSON.stringify({ email: "user@example.com", password: "password" })
});
const data = await response.json();`}</pre>
      </section>
    </div>
  );
}