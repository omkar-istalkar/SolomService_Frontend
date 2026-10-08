import { useState } from "react";
import { Sparkles, ShieldCheck, Lock } from "lucide-react";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";

export default function AuthPages({ projects, selectedProject, onSelectProject }) {
  const [selectedTheme, setSelectedTheme] = useState("Modern");
  const proj = selectedProject || projects[0] || { id: 1, name: "Sample Project" };

  return (
    <div className="ud-content animate-fade-in">
      <AnimatedBackground variant="security" />

      <div className="ud-page-actions">
        <div>
          <h2>Authentication Pages Generator</h2>
          <p>Configure hosted login and registration pages for your app.</p>
        </div>
        <select
          className="ud-select-modern"
          value={proj.id}
          onChange={(event) => onSelectProject(Number(event.target.value))}
          aria-label="Select project for authentication pages"
        >
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="ud-auth-grid">
        <div className="ud-auth-preview glass-panel">
          <div className="auth-browser">
            <div className="browser-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <div className="browser-url">
                <Lock size={12} className="url-lock" /> authflow.com/login?app={proj.name.toLowerCase().replaceAll(/\s+/g, "-")}
              </div>
            </div>

            <div className={`login-preview theme-${selectedTheme.toLowerCase()}`}>
              <div className="preview-logo-badge">
                <ShieldCheck size={24} />
              </div>
              <h3>Welcome Back</h3>
              <p>Log in to {proj.name}</p>

              <div className="preview-form-stub">
                <div className="stub-input">Email address</div>
                <div className="stub-input">Password</div>
                <button type="button" className="stub-btn">
                  Log In
                </button>
              </div>
              <small>Powered by Solom Services</small>
            </div>
          </div>
        </div>

        <section className="ud-panel auth-settings glass-panel">
          <h3>Form Customization</h3>
          <p>Customize how your authentication pages look to users.</p>

          <div className="setting-group">
            <label htmlFor="ud-auth-project-name">Connected Application</label>
            <input id="ud-auth-project-name" className="ud-input" value={proj.name} readOnly />
          </div>

          <div className="setting-group">
            <label htmlFor="ud-auth-page-type">Page Type</label>
            <select id="ud-auth-page-type" className="ud-input" defaultValue="Login & Registration">
              <option>Login &amp; Registration</option>
              <option>Login Only</option>
              <option>Registration Only</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Theme Style</label>
            <div className="theme-options">
              {["Modern", "Minimal", "Dark"].map((theme) => (
                <button
                  key={theme}
                  className={`theme-option ${selectedTheme === theme ? "selected" : ""}`}
                  type="button"
                  onClick={() => setSelectedTheme(theme)}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          <button className="ud-primary-button full glow-btn" type="button">
            <Sparkles size={16} />
            <span>Generate Hosted Auth Link</span>
          </button>
        </section>
      </div>
    </div>
  );
}