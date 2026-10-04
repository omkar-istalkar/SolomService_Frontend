const navigationGroups = [
  {
    title: "Overview",
    items: [{ id: "dashboard", label: "Dashboard", icon: "▦" }],
  },
  {
    title: "Applications",
    items: [
      { id: "projects", label: "My Projects", icon: "◫" },
      { id: "api", label: "API & Integration", icon: "</>" },
      { id: "auth-page", label: "Auth Pages", icon: "◈" },
    ],
  },
  {
    title: "User Management",
    items: [
      { id: "users", label: "Users", icon: "♙" },
      { id: "export", label: "Export Data", icon: "⇩" },
    ],
  },
];

export default function Sidebar({ activeSection, onNavigate }) {
  return (
    <aside className="ud-sidebar">
      <div className="ud-brand">
        <div className="ud-brand-logo">S</div>
        <div>
          <h2>Solom Services</h2>
          <span>Developer Console</span>
        </div>
      </div>

      {/* <div className="ud-user-mini">
        <div className="ud-avatar">O</div>
        <div>
          <strong>Omkar</strong>
          <span>Developer</span>
        </div>
      </div> */}

      <nav className="ud-navigation" aria-label="Dashboard navigation">
        {navigationGroups.map((group) => (
          <div className="ud-nav-group" key={group.title}>
            <div className="ud-nav-title">{group.title}</div>
            {group.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ud-nav-item ${activeSection === item.id ? "active" : ""}`}
                onClick={() => onNavigate(item.id)}
                aria-current={activeSection === item.id ? "page" : undefined}
              >
                <span className="ud-nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}