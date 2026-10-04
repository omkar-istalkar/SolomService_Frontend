export default function AuthPages({ projects, selectedProject, onSelectProject }) {
  return (
    <div className="ud-content">
      <div className="ud-page-actions">
        <div>
          <h2>Authentication Pages</h2>
          <p>Generate ready-to-use login and registration pages.</p>
        </div>
        <select
          className="ud-select"
          value={selectedProject.id}
          onChange={(event) => onSelectProject(Number(event.target.value))}
          aria-label="Select project for authentication pages"
        >
          {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
        </select>
      </div>

      <div className="ud-auth-grid">
        <div className="ud-auth-preview">
          <div className="auth-browser">
            <div className="browser-bar"><span /><span /><span /><div>authflow.com/login</div></div>
            <div className="login-preview">
              <div className="preview-logo">A</div>
              <h3>Welcome Back</h3>
              <p>Login to your account</p>
              <input placeholder="Email address" aria-label="Preview email address" />
              <input placeholder="Password" aria-label="Preview password" type="password" />
              <button type="button">Login</button>
              <small>Don't have an account? Register</small>
            </div>
          </div>
        </div>

        <section className="ud-panel auth-settings">
          <h3>Generate Authentication Page</h3>
          <p>Create a hosted authentication page for your application.</p>
          <label htmlFor="ud-auth-project-name">Application Name</label>
          <input id="ud-auth-project-name" className="ud-input" value={selectedProject.name} readOnly />
          <label htmlFor="ud-auth-page-type">Page Type</label>
          <select id="ud-auth-page-type" className="ud-input" defaultValue="Login & Registration">
            <option>Login &amp; Registration</option>
            <option>Login Only</option>
            <option>Registration Only</option>
          </select>
          <label>Theme</label>
          <div className="theme-options">
            <button className="theme-option selected" type="button">Modern</button>
            <button className="theme-option" type="button">Minimal</button>
            <button className="theme-option" type="button">Dark</button>
          </div>
          <button className="ud-primary-button full" type="button" disabled>Generate Authentication Page</button>
        </section>
      </div>
    </div>
  );
}