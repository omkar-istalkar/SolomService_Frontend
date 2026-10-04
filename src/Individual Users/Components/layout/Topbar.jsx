export default function Topbar({ title, userName}) {
  return (
    <header className="ud-header">
      <div>
        <div className="ud-breadcrumb">Console / {title}</div>
        <h1>{title}</h1>
      </div>

      <div className="ud-header-actions">
        <button className="ud-icon-button" type="button" aria-label="Notifications">
          <span aria-hidden="true">♧</span>
          <span className="notification-dot" />
        </button>
        <div className="ud-profile">
          <div className="ud-avatar large" aria-hidden="true"><h1>{userName[0]}</h1></div>
          <div>
            <strong>{userName || "User"}</strong>
            <span>Developer</span>
          </div>
          <span aria-hidden="true">⌄</span>
        </div>
      </div>
    </header>
  );
}