import { downloadUsers } from "../exports/downloadUsers";
import { Search, Download, Plus } from "lucide-react";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";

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
    <div className="ud-content animate-fade-in">
      <AnimatedBackground variant="particles" />

      <div className="ud-page-actions">
        <div>
          <h2>User Database Management</h2>
          <p>Monitor users registered across all your connected applications.</p>
        </div>
        <button className="ud-primary-button glow-btn" type="button">
          <Plus size={18} />
          <span>Add User</span>
        </button>
      </div>

      <section className="ud-panel glass-panel">
        <div className="ud-table-toolbar">
          <div className="ud-search-wrapper">
            <Search size={16} className="search-icon" />
            <input
              aria-label="Search users"
              placeholder="Search by name or email..."
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>

          <div className="filters-group flex">
            <select
              className="ud-filter"
              value={projectFilter}
              onChange={(event) => onProjectFilterChange(event.target.value)}
              aria-label="Filter by project"
            >
              <option value="all">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>

            <select
              className="ud-filter"
              value={statusFilter}
              onChange={(event) => onStatusFilterChange(event.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <button
            className="ud-secondary-button export-btn"
            type="button"
            onClick={() => downloadUsers(users)}
          >
            <Download size={16} />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="ud-table-container">
          <table className="ud-table">
            <thead>
              <tr>
                <th>User Profile</th>
                <th>Project</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined Date</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td className="ud-empty-state-cell" colSpan="5">
                    No users found matching your search or filters.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div className="table-user">
                        <div className="table-avatar">{u.name.charAt(0).toUpperCase()}</div>
                        <div className="user-table-info">
                          <strong>{u.name}</strong>
                          <span>{u.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="project-tag">{u.project}</span>
                    </td>
                    <td>
                      <span className="role-badge">{u.role}</span>
                    </td>
                    <td>
                      <span
                        className={`user-status ${
                          u.status === "Active" ? "active" : "inactive"
                        }`}
                      >
                        ● {u.status}
                      </span>
                    </td>
                    <td>
                      <span className="date-text">{u.joined}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}