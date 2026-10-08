import { useState } from "react";
import { Copy, Check, Eye, EyeOff, Terminal } from "lucide-react";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";

function ApiEndpoint({ method, endpoint, description }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(endpoint);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="ud-endpoint-card">
      <span className={`method-badge ${method.toLowerCase()}`}>{method}</span>
      <code className="endpoint-code">{endpoint}</code>
      <span className="endpoint-desc">{description}</span>
      <button type="button" className="copy-btn-mini" onClick={handleCopy}>
        {copied ? <Check size={14} className="copied-text" /> : <Copy size={14} />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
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
  const [copiedBaseUrl, setCopiedBaseUrl] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  const proj = selectedProject || projects[0] || { id: 1, name: "Sample Project" };

  const handleCopyBaseUrl = () => {
    navigator.clipboard?.writeText("https://api.authflow.com/v1");
    setCopiedBaseUrl(true);
    setTimeout(() => setCopiedBaseUrl(false), 1800);
  };

  const handleCopyApiKey = () => {
    navigator.clipboard?.writeText("af_live_8f2d9a8c1e4b901283");
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 1800);
  };

  return (
    <div className="ud-content animate-fade-in">
      <AnimatedBackground variant="network" />

      <div className="ud-page-actions">
        <div>
          <h2>API &amp; Integration</h2>
          <p>Generate credentials and integrate Solom Auth into your frontend/backend.</p>
        </div>
        <select
          className="ud-select-modern"
          value={proj.id}
          onChange={(event) => onSelectProject(Number(event.target.value))}
          aria-label="Select project for API integration"
        >
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="ud-api-layout">
        <section className="ud-panel glass-panel">
          <div className="ud-panel-header">
            <div>
              <h3>Authentication Credentials</h3>
              <p>Live API keys for <strong>{proj.name}</strong></p>
            </div>
            <span className="ud-status active">● Active</span>
          </div>

          <div className="ud-api-row">
            <div>
              <span>API Base URL</span>
              <code>https://api.authflow.com/v1</code>
            </div>
            <button className="copy-button" type="button" onClick={handleCopyBaseUrl}>
              {copiedBaseUrl ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedBaseUrl ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <div className="ud-api-row">
            <div>
              <span>API Key (Public Client ID)</span>
              <code>{showApiKey ? "af_live_8f2d9a8c1e4b901283" : "af_live_••••••••••••••••••••"}</code>
            </div>
            <div className="btn-row-flex">
              <button className="copy-button" type="button" onClick={onToggleApiKey}>
                {showApiKey ? <EyeOff size={14} /> : <Eye size={14} />}
                <span>{showApiKey ? "Hide" : "Reveal"}</span>
              </button>
              <button className="copy-button" type="button" onClick={handleCopyApiKey}>
                {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <div className="ud-api-row">
            <div>
              <span>API Secret Key</span>
              <code>sec_live_••••••••••••••••••••</code>
            </div>
            <button className="copy-button disabled" type="button" disabled>
              Regenerate
            </button>
          </div>
        </section>

        <section className="ud-panel glass-panel">
          <div className="ud-panel-header">
            <div>
              <h3>Available REST Endpoints</h3>
              <p>Standard authentication endpoints for your app.</p>
            </div>
          </div>
          <div className="endpoints-list">
            <ApiEndpoint method="POST" endpoint="/auth/login" description="Authenticate a user" />
            <ApiEndpoint method="POST" endpoint="/auth/register" description="Register a new user" />
            <ApiEndpoint method="GET" endpoint="/users/me" description="Get profile info" />
            <ApiEndpoint method="POST" endpoint="/auth/logout" description="Revoke JWT token" />
          </div>
        </section>
      </div>

      <section className="ud-panel glass-panel">
        <div className="ud-panel-header">
          <div>
            <h3>Integration Example</h3>
            <p>JavaScript / React login request example.</p>
          </div>
          <div className="code-tabs">
            <button className="code-tab active" type="button">
              <Terminal size={14} /> JavaScript / Fetch
            </button>
          </div>
        </div>
        <pre className="ud-code-block">{`const response = await fetch("https://api.authflow.com/v1/auth/login", {
  method: "POST",
  headers: { 
    "Content-Type": "application/json", 
    "X-API-KEY": "af_live_8f2d9a8c1e4b901283" 
  },
  body: JSON.stringify({ 
    email: "user@example.com", 
    password: "your_password" 
  })
});

const data = await response.json();
console.log("Logged in user token:", data.token);`}</pre>
      </section>
    </div>
  );
}