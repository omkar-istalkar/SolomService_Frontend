import React from "react";
import "./common.css";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon = null,
  loading = false,
  className = "",
  style = {},
  disabled = false,
  type = "button",
  onClick,
  ...props
}) {
  const baseClass = `app-btn btn-${variant} btn-${size} ${className}`;

  return (
    <button
      type={type}
      className={baseClass}
      style={style}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading ? (
        <span className="btn-loading">
          <span className="btn-spinner" />
          <span>Loading...</span>
        </span>
      ) : (
        <>
          {icon && <span className="btn-icon">{icon}</span>}
          <span>{children}</span>
        </>
      )}
    </button>
  );
}
