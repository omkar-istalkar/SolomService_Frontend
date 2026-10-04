import { useState } from "react";

export default function AddProjectModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName) {
      onCreate({ name: trimmedName, description: description.trim() });
    }
  }

  return (
    <div
      className="ud-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        className="ud-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ud-create-project-title"
        onSubmit={handleSubmit}
      >
        <div className="ud-modal-header">
          <div>
            <span className="ud-eyebrow">NEW APPLICATION</span>
            <h2 id="ud-create-project-title">Create Project</h2>
          </div>
          <button className="ud-close" type="button" onClick={onClose} aria-label="Close dialog">
            ×
          </button>
        </div>
        <p className="modal-description">Connect your application with AuthFlow authentication.</p>

        <label htmlFor="ud-project-name">Project Name</label>
        <input
          id="ud-project-name"
          className="ud-input"
          placeholder="e.g. My E-Commerce App"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={80}
          autoFocus
          required
        />
        <label htmlFor="ud-project-description">Description</label>
        <textarea
          id="ud-project-description"
          className="ud-input textarea"
          placeholder="Describe your application..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={240}
        />
        <label htmlFor="ud-project-type">Application Type</label>
        <select id="ud-project-type" className="ud-input" defaultValue="Web Application">
          <option>Web Application</option>
          <option>Mobile Application</option>
          <option>Desktop Application</option>
          <option>API / Backend</option>
        </select>
        <div className="modal-actions">
          <button className="ud-secondary-button" type="button" onClick={onClose}>Cancel</button>
          <button className="ud-primary-button" type="submit">Create Project</button>
        </div>
      </form>
    </div>
  );
}