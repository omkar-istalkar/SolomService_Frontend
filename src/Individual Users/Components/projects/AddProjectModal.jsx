import { useState } from "react";
import api from "../../../api";

export default function AddProjectModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await api.post("/api/projects/createProject", {
        projectName: trimmedName,
        projectDescription: trimmedDescription,
      });

      console.log("Project created:", response.data);

      if (onCreate) {
        onCreate(response.data);
      }

      setName("");
      setDescription("");
      onClose();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || error.message || "Unable to create project."
      );
      console.error(
        "Failed to create project:",
        error.response?.data || error.message,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="ud-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose();
      }}
    >
      <form
        className="ud-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ud-create-project-title"
        onSubmit={handleSubmit}
      >
        <div className="ud-modal-glow" aria-hidden="true" />
        <div className="ud-modal-header">
          <div className="ud-modal-title-group">
            <div className="ud-project-visual" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div>
              <span className="ud-eyebrow">NEW APPLICATION</span>
              <h2 id="ud-create-project-title">Create Project</h2>
              <p className="modal-description">
                Set up a new application and connect it to your AuthFlow workspace.
              </p>
            </div>
          </div>
          <button
            className="ud-close"
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            disabled={isSubmitting}
          >
            ×
          </button>
        </div>

        <div className="ud-form-group">
          <div className="ud-field-label-row">
            <label htmlFor="ud-project-name">Project Name</label>
            <span>Required</span>
          </div>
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
        </div>

        <div className="ud-form-group">
          <div className="ud-field-label-row">
            <label htmlFor="ud-project-description">Description</label>
            <span>Optional</span>
          </div>
          <textarea
            id="ud-project-description"
            className="ud-input textarea"
            placeholder="Describe your application..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={240}
            rows={4}
          />
          <div className="ud-character-count" aria-live="polite">
            {description.length}/240
          </div>
        </div>

        <div className="ud-auth-info">
          <span className="ud-auth-info-icon" aria-hidden="true">
            ✓
          </span>
          <div>
            <strong>Authentication ready</strong>
            <p>Your project will be connected to AuthFlow authentication.</p>
          </div>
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
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            className="ud-primary-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="ud-spinner" aria-hidden="true" />
                Creating...
              </>
            ) : (
              "Create Project"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
