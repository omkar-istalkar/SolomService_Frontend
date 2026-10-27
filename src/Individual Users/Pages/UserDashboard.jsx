import { useState, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate, Navigate } from "react-router-dom";
import Sidebar from "../Components/layout/Sidebar";
import Topbar from "../Components/layout/Topbar";
import DashboardHome from "../Components/dashboard/DashboardHome";
import ProjectsPage from "../Components/projects/ProjectsPage";
import AddProjectModal from "../Components/projects/AddProjectModal";
import ApiIntegration from "../Components/integrations/ApiIntegration";
import AuthPages from "../Components/integrations/AuthPages";
import UsersPage from "../Components/users/UsersPage";
import ExportDataPage from "../Components/exports/ExportDataPage";
import { initialUsers } from "../data/userDashboardData";
import api from "../../api";
import "./UserDashboard.css";

const pageTitles = {
  "/user-dashboard": "Dashboard",
  "/user-dashboard/": "Dashboard",
  "/user-dashboard/dashboard": "Dashboard",
  "/user-dashboard/projects": "My Projects",
  "/user-dashboard/api": "API & Integration",
  "/user-dashboard/auth-page": "Authentication Pages",
  "/user-dashboard/users": "Users",
  "/user-dashboard/export": "Export Data",
};

export default function UserDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAddProject, setShowAddProject] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    let isActive = true;
    async function loadProjects() {
      try {
        const response = await api.get("/api/projects/getProjects");
        if (isActive && Array.isArray(response.data)) {
          setProjects(response.data);
        }
      } catch (error) {
        console.error("Unable to load projects in UserDashboard:", error);
      }
    }
    loadProjects();
    return () => {
      isActive = false;
    };
  }, []);

  const filteredUsers = initialUsers.filter((user) => {
    const matchesSearch = `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesProject = projectFilter === "all" || user.project === projectFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;

    return matchesSearch && matchesProject && matchesStatus;
  });

  async function handleCreateProject(newProjData) {
    let backendProjects = [];

    try {
      const response = await api.get("/api/projects/getProjects");
      if (Array.isArray(response.data)) {
        backendProjects = response.data;
      }
    } catch (error) {
      console.error("Unable to refresh projects after creation:", error);
    }

    const projectByName = backendProjects.find(
      (project) =>
        project.projectName?.trim().toLowerCase() ===
        newProjData?.projectName?.trim().toLowerCase()
    );
    const project =
      projectByName || {
        id: newProjData?.id || Date.now(),
        projectName: newProjData?.projectName || newProjData?.name,
        projectDescription:
          newProjData?.projectDescription || newProjData?.description || "",
        users: 0,
        status: "Active",
        createdAt: new Intl.DateTimeFormat("en", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }).format(new Date()),
      };

    setProjects(
      backendProjects.length > 0
        ? backendProjects
        : [project]
    );
    setSelectedProject(project);
    setShowAddProject(false);
    navigate("/user-dashboard/projects");
  }

  function handleSelectProject(projectId) {
    const proj = projects.find((item) => item.id === Number(projectId));
    if (proj) setSelectedProject(proj);
  }

  function handleOpenProject(project, targetRoute) {
    setSelectedProject(project);
    const projId = project?.id ?? project?.projectId ?? project?._id;
    if (targetRoute === "api") {
      navigate(projId ? `/user-dashboard/api/${projId}` : `/user-dashboard/api`);
    } else if (targetRoute) {
      navigate(`/user-dashboard/${targetRoute}`);
    }
  }

  // Safely parse user from localStorage
  const storedUserRaw = localStorage.getItem("user");
  let user = { fullName: "User", email: "user@example.com" };
  if (storedUserRaw) {
    try {
      user = JSON.parse(storedUserRaw);
    } catch (e) {
      console.error("Error reading stored user", e);
    }
  }

  let currentTitle = pageTitles[location.pathname];
  if (!currentTitle) {
    if (location.pathname.startsWith("/user-dashboard/api")) {
      currentTitle = "API & Integration";
    } else {
      currentTitle = "Developer Console";
    }
  }
  const defaultProj = selectedProject || projects[0] || { id: 1, name: "Default Project", projectName: "Default Project" };

  return (
    <div className="ud-layout">
      <Sidebar user={user} />
      
      <main className="ud-main">
        <Topbar title={currentTitle} userName={user.fullName} />

        <div className="ud-body-wrapper">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardHome
                  projects={projects}
                  onAddProject={() => setShowAddProject(true)}
                  onSelectProject={(proj) => handleOpenProject(proj, "api")}
                  user={user}
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <DashboardHome
                  projects={projects}
                  onAddProject={() => setShowAddProject(true)}
                  onSelectProject={(proj) => handleOpenProject(proj, "api")}
                  user={user}
                />
              }
            />
            <Route
              path="/projects"
              element={
                <ProjectsPage
                  projects={projects}
                  onAddProject={() => setShowAddProject(true)}
                  onSelectProject={handleOpenProject}
                  onProjectsLoaded={setProjects}
                />
              }
            />
            <Route
              path="/api"
              element={
                <ApiIntegration
                  projects={projects}
                  onProjectsLoaded={setProjects}
                  onAddProject={() => setShowAddProject(true)}
                />
              }
            />
            <Route
              path="/api/:projectId"
              element={
                <ApiIntegration
                  projects={projects}
                  onProjectsLoaded={setProjects}
                  onAddProject={() => setShowAddProject(true)}
                />
              }
            />
            <Route
              path="/auth-page"
              element={
                <AuthPages
                  projects={projects.length > 0 ? projects.map(p => ({ id: p.id, name: p.projectName || p.name })) : [{ id: 1, name: "Sample Project" }]}
                  selectedProject={{ id: defaultProj.id, name: defaultProj.projectName || defaultProj.name || "Sample Project" }}
                  onSelectProject={handleSelectProject}
                />
              }
            />
            <Route
              path="/users"
              element={
                <UsersPage
                  users={filteredUsers}
                  projects={projects.map(p => ({ id: p.id, name: p.projectName || p.name }))}
                  search={search}
                  onSearchChange={setSearch}
                  projectFilter={projectFilter}
                  onProjectFilterChange={setProjectFilter}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                />
              }
            />
            <Route
              path="/export"
              element={
                <ExportDataPage
                  projects={projects.length > 0 ? projects.map(p => ({ id: p.id, name: p.projectName || p.name })) : [{ id: 1, name: "Sample Project" }]}
                  users={initialUsers}
                />
              }
            />
          </Routes>
        </div>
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