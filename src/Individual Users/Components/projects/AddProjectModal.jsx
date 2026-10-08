import { useState } from "react";
import api from "../../../api";
import { FolderPlus, X, Check, Loader2, Sparkles } from "lucide-react";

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

      console.log("Project created successfully:", response.data);

      if (onCreate) {
        await onCreate(response.data);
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
      className="ud-modal-overlay animate-fade-in"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose();
      }}
    >
      <form
        className="ud-modal glass-panel animate-scale-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ud-create-project-title"
        onSubmit={handleSubmit}
      >
        <div className="ud-modal-glow" aria-hidden="true" />
        
        <div className="ud-modal-header">
          <div className="ud-modal-title-group">
            <div className="ud-modal-icon-badge" aria-hidden="true">
              <FolderPlus size={22} />
            </div>
            <div>
              <span className="ud-eyebrow">NEW APPLICATION</span>
              <h2 id="ud-create-project-title">Create Project</h2>
              <p className="modal-description">
                Connect a new web or mobile application to your authentication workspace.
              </p>
            </div>
          </div>
          <button
            className="ud-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            disabled={isSubmitting}
          >
            <X size={18} />
          </button>
        </div>

        <div className="ud-form-group">
          <div className="ud-field-label-row">
            <label htmlFor="ud-project-name">Project Name</label>
            <span className="required-tag">Required</span>
          </div>
          <input
            id="ud-project-name"
            className="ud-input"
            placeholder="e.g. My E-Commerce Store"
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
            <span className="optional-tag">Optional</span>
          </div>
          <textarea
            id="ud-project-description"
            className="ud-input textarea"
            placeholder="Describe what your application does..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={240}
            rows={3}
          />
          <div className="ud-character-count" aria-live="polite">
            {description.length}/240
          </div>
        </div>

        <div className="ud-auth-info-banner">
          <Check size={18} className="banner-check-icon" />
          <div>
            <strong>Authentication Ready</strong>
            <p>API Keys &amp; OAuth routes will automatically be generated for this project.</p>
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
            className="ud-primary-button glow-btn"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="ud-spinner-icon" />
                <span>Creating...</span>
              </>
            ) : (
              <span>Create Project</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
