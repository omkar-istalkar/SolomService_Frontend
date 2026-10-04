import { downloadUsers } from "../exports/downloadUsers";

export default function UsersPage({
  users,
  projects,
  search,
  onSearchChange,
  projectFilter,
  onProjectFilterChange,
  statusFilter,
  onStatusFilterChange,
}) {
  return (
    <div className="ud-content">
      <div className="ud-page-actions">
        <div>
          <h2>Users</h2>
          <p>Manage users registered through your applications.</p>
        </div>
        <button className="ud-primary-button" type="button" disabled>+ Add User</button>
      </div>

      <section className="ud-panel">
        <div className="ud-table-toolbar">
          <label className="ud-search">
            <span aria-hidden="true">⌕</span>
            <input
              aria-label="Search users"
              placeholder="Search users..."
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </label>
          <select className="ud-filter" value={projectFilter} onChange={(event) => onProjectFilterChange(event.target.value)} aria-label="Filter by project">
            <option value="all">All Projects</option>
            {projects.map((project) => <option key={project.id} value={project.name}>{project.name}</option>)}
          </select>
          <select className="ud-filter" value={statusFilter} onChange={(event) => onStatusFilterChange(event.target.value)} aria-label="Filter by status">
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button className="ud-secondary-button" type="button" onClick={() => downloadUsers(users)}>
            ⇩ Export CSV
          </button>
        </div>

        <div className="ud-table-container">
          <table className="ud-table">
            <thead>
              <tr><th>User</th><th>Project</th><th>Role</th><th>Status</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td className="ud-empty-state" colSpan="5">No users match these filters.</td></tr>
              ) : users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="table-user">
                      <div className="table-avatar">{user.name.charAt(0)}</div>
                      <div><strong>{user.name}</strong><span>{user.email}</span></div>
                    </div>
                  </td>
                  <td>{user.project}</td>
                  <td><span className="role-badge">{user.role}</span></td>
                  <td><span className={`user-status ${user.status === "Active" ? "active" : "inactive"}`}>● {user.status}</span></td>
                  <td>{user.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}