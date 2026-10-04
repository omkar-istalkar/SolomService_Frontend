import { useState } from "react";
import Sidebar from "../Components/layout/Sidebar";
import Topbar from "../Components/layout/Topbar";
import DashboardHome from "../Components/dashboard/DashboardHome";
import ProjectsPage from "../Components/projects/ProjectsPage";
import AddProjectModal from "../Components/projects/AddProjectModal";
import ApiIntegration from "../Components/integrations/ApiIntegration";
import AuthPages from "../Components/integrations/AuthPages";
import UsersPage from "../Components/users/UsersPage";
import ExportDataPage from "../Components/exports/ExportDataPage";
import { initialProjects, initialUsers } from "../data/userDashboardData";
import "./UserDashboard.css";

const pageTitles = {
  dashboard: "Dashboard",
  projects: "My Projects",
  api: "API & Integration",
  "auth-page": "Authentication Pages",
  users: "Users",
  export: "Export Data",
};

export default function UserDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [projects, setProjects] = useState(initialProjects);
  const [selectedProject, setSelectedProject] = useState(initialProjects[0]);
  const [showAddProject, setShowAddProject] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredUsers = initialUsers.filter((user) => {
    const matchesSearch = `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesProject = projectFilter === "all" || user.project === projectFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;

    return matchesSearch && matchesProject && matchesStatus;
  });

  function handleCreateProject({ name, description }) {
    const project = {
      id: Date.now(),
      name,
      description,
      users: 0,
      status: "Active",
      created: new Intl.DateTimeFormat("en", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date()),
    };

    setProjects((currentProjects) => [project, ...currentProjects]);
    setSelectedProject(project);
    setActiveSection("projects");
    setShowAddProject(false);
  }

  function handleSelectProject(projectId) {
    const project = projects.find((item) => item.id === Number(projectId));
    if (project) setSelectedProject(project);
  }

  function handleOpenProject(project, section) {
    setSelectedProject(project);
    setActiveSection(section);
  }

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="ud-layout">
      <Sidebar activeSection={activeSection} onNavigate={setActiveSection} />
      <main className="ud-main">
        <Topbar title={pageTitles[activeSection] ?? "Dashboard"} userName={user.fullName}/>

        {activeSection === "dashboard" && (
          <DashboardHome
            projects={projects}
            onNavigate={setActiveSection}
            onAddProject={() => setShowAddProject(true)}
            onSelectProject={(project) => handleOpenProject(project, "api")}
            user={user}
          />
        )}

        {activeSection === "projects" && (
          <ProjectsPage
            projects={projects}
            onAddProject={() => setShowAddProject(true)}
            onSelectProject={handleOpenProject}
          />
        )}

        {activeSection === "api" && (
          <ApiIntegration
            projects={projects}
            selectedProject={selectedProject}
            onSelectProject={handleSelectProject}
            showApiKey={showApiKey}
            onToggleApiKey={() => setShowApiKey((visible) => !visible)}
          />
        )}

        {activeSection === "auth-page" && (
          <AuthPages
            projects={projects}
            selectedProject={selectedProject}
            onSelectProject={handleSelectProject}
          />
        )}

        {activeSection === "users" && (
          <UsersPage
            users={filteredUsers}
            projects={projects}
            search={search}
            onSearchChange={setSearch}
            projectFilter={projectFilter}
            onProjectFilterChange={setProjectFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />
        )}

        {activeSection === "export" && (
          <ExportDataPage projects={projects} users={initialUsers} />
        )}
      </main>

      {showAddProject && (
        <AddProjectModal
          onClose={() => setShowAddProject(false)}
          onCreate={handleCreateProject}
        />
      )}
    </div>
  );
}