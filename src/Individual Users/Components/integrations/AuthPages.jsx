import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Copy,
  Eye,
  FileText,
  FolderKanban,
  ImagePlus,
  Layers3,
  Lock,
  Monitor,
  MoreHorizontal,
  Pencil,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Trash2,
  Upload,
  UserRound,
  Wand2,
} from "lucide-react";
import AnimatedBackground from "../../../Components/common/AnimatedBackground";

const demoProjects = [
  {
    id: 1,
    name: "Sample Project",
    description: "Main customer portal",
    status: "Active",
  },
  {
    id: 2,
    name: "Client Portal",
    description: "Customer identity and access",
    status: "Active",
  },
  {
    id: 3,
    name: "Test Update 3",
    description: "QA environment for onboarding",
    status: "Draft",
  },
  {
    id: 4,
    name: "Ecommerce Application",
    description: "Commerce login and account flows",
    status: "Active",
  },
];

const pageTypeOptions = [
  {
    value: "Login",
    icon: Lock,
    description: "Secure sign in for existing users",
  },
  { value: "Register", icon: UserRound, description: "Create a new account" },
  {
    value: "Forgot Password",
    icon: ShieldCheck,
    description: "Help users recover access",
  },
  {
    value: "Reset Password",
    icon: BadgeCheck,
    description: "Set a new password securely",
  },
  {
    value: "Email Verification",
    icon: CheckCircle2,
    description: "Verify a user email address",
  },
];

const demoPages = [
  {
    id: "auth-1",
    projectId: 1,
    projectName: "Sample Project",
    name: "Login",
    route: "/login",
    type: "Login",
    creationMode: "System Generated",
    status: "Active",
    updatedAt: "2025-03-31T12:00:00.000Z",
  },
  {
    id: "auth-2",
    projectId: 1,
    projectName: "Sample Project",
    name: "Register",
    route: "/register",
    type: "Register",
    creationMode: "Custom",
    status: "Draft",
    updatedAt: "2025-03-30T09:15:00.000Z",
  },
  {
    id: "auth-3",
    projectId: 2,
    projectName: "Client Portal",
    name: "Forgot Password",
    route: "/forgot-password",
    type: "Forgot Password",
    creationMode: "System Generated",
    status: "Published",
    updatedAt: "2025-03-29T18:40:00.000Z",
  },
  {
    id: "auth-4",
    projectId: 2,
    projectName: "Client Portal",
    name: "Reset Password",
    route: "/reset-password",
    type: "Reset Password",
    creationMode: "Custom",
    status: "Active",
    updatedAt: "2025-03-27T11:00:00.000Z",
  },
  {
    id: "auth-5",
    projectId: 3,
    projectName: "Test Update 3",
    name: "Verify Email",
    route: "/verify-email",
    type: "Email Verification",
    creationMode: "System Generated",
    status: "Active",
    updatedAt: "2025-03-26T16:10:00.000Z",
  },
  {
    id: "auth-6",
    projectId: 4,
    projectName: "Ecommerce Application",
    name: "Customer Login",
    route: "/shop/login",
    type: "Login",
    creationMode: "Custom",
    status: "Draft",
    updatedAt: "2025-03-25T15:00:00.000Z",
  },
];

const componentLibraryGroups = [
  {
    id: "layout",
    label: "Layout & Structure",
    items: [
      { type: "heading", label: "Heading", icon: FileText },
      { type: "paragraph", label: "Paragraph", icon: Layers3 },
      { type: "divider", label: "Divider", icon: Layers3 },
      { type: "image", label: "Image / Logo", icon: ImagePlus },
    ],
  },
  {
    id: "auth",
    label: "Authentication",
    items: [
      { type: "emailInput", label: "Email Input", icon: UserRound },
      { type: "passwordInput", label: "Password Input", icon: Lock },
      { type: "checkbox", label: "Checkbox", icon: Check },
      { type: "button", label: "Button", icon: Sparkles },
      { type: "link", label: "Link", icon: ChevronDown },
    ],
  },
];

const backgroundPresets = [
  {
    id: "minimal-dark",
    label: "Minimal Dark",
    background: "linear-gradient(135deg, #0b0d12 0%, #121826 100%)",
    overlay: "rgba(10, 14, 20, 0.46)",
  },
  {
    id: "gold-aurora",
    label: "Gold Aurora",
    background:
      "radial-gradient(circle at top, rgba(245, 200, 76, 0.25), transparent 35%), linear-gradient(135deg, #121316 0%, #171c2a 45%, #0d141f 100%)",
    overlay: "rgba(12, 17, 25, 0.52)",
  },
  {
    id: "deep-blue",
    label: "Deep Blue",
    background: "linear-gradient(135deg, #0a1120 0%, #111d34 100%)",
    overlay: "rgba(7, 12, 25, 0.48)",
  },
  {
    id: "purple-glow",
    label: "Purple Glow",
    background:
      "radial-gradient(circle at center, rgba(157, 92, 255, 0.22), transparent 30%), linear-gradient(135deg, #0d0f1a 0%, #1d1630 100%)",
    overlay: "rgba(12, 10, 18, 0.56)",
  },
];

const createDefaultBuilder = () => [
  {
    id: "builder-1",
    type: "heading",
    label: "Welcome Back",
    text: "Welcome Back",
    size: 28,
    weight: 700,
    align: "center",
    color: "#f5f5f5",
  },
  {
    id: "builder-2",
    type: "paragraph",
    label: "Log in to continue",
    text: "Log in to continue",
    size: 14,
    weight: 400,
    align: "center",
    color: "#a8b5c6",
  },
  {
    id: "builder-3",
    type: "emailInput",
    label: "Email address",
    placeholder: "you@example.com",
    required: true,
    inputType: "email",
  },
  {
    id: "builder-4",
    type: "passwordInput",
    label: "Password",
    placeholder: "Password",
    required: true,
    inputType: "password",
  },
  { id: "builder-5", type: "checkbox", label: "Remember me", checked: true },
  {
    id: "builder-6",
    type: "button",
    label: "Log In",
    variant: "primary",
    background: "#f5c84c",
    text: "#111827",
    radius: 12,
  },
  {
    id: "builder-7",
    type: "link",
    label: "Forgot password?",
    href: "/forgot-password",
  },
];

const formatDate = (value) => {
  if (!value) return "Just now";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
};

export default function AuthPages({
  projects,
  selectedProject,
  onSelectProject,
}) {
  const normalizedProjects = useMemo(() => {
    if (Array.isArray(projects) && projects.length > 0) {
      return projects.map((project, index) => ({
        id: Number(project.id ?? project.projectId ?? index + 1),
        name: project.projectName || project.name || `Project ${index + 1}`,
        description:
          project.projectDescription ||
          project.description ||
          "Connected application",
        status: project.status || "Active",
      }));
    }
    return demoProjects;
  }, [projects]);

  const [pageData, setPageData] = useState(demoPages);
  const [view, setView] = useState("dashboard");
  const [dashboardFilter, setDashboardFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState(
    selectedProject?.id || normalizedProjects[0]?.id || 1,
  );
  const [workflow, setWorkflow] = useState({
    step: 1,
    projectId: normalizedProjects[0]?.id || 1,
    pageType: "Login",
    pageName: "Login",
    route: "/login",
    title: "Welcome Back",
    subtitle: "Log in to continue",
    creationMode: "system",
  });
  const [builderComponents, setBuilderComponents] = useState(
    createDefaultBuilder(),
  );
  const [selectedComponentId, setSelectedComponentId] = useState("builder-3");
  const [viewport, setViewport] = useState("desktop");
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState("");
  const [librarySearch, setLibrarySearch] = useState("");
  const [expandedCategory, setExpandedCategory] = useState("layout");
  const [selectedTarget, setSelectedTarget] = useState("page");
  const [pageDesign, setPageDesign] = useState({
    backgroundType: "gradient",
    background:
      "radial-gradient(circle at top, rgba(245, 200, 76, 0.18), transparent 30%), linear-gradient(135deg, #0b0d12 0%, #121826 100%)",
    overlay: "rgba(14, 18, 29, 0.62)",
    cardBackground: "rgba(15, 19, 29, 0.86)",
    cardRadius: 24,
    glow: 0,
    blur: 0,
    width: 420,
    shadow: "0 24px 60px rgba(0, 0, 0, 0.32)",
  });

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 2400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const currentProjectData =
    normalizedProjects.find((project) => project.id === selectedProjectId) ||
    normalizedProjects[0];

  const projectPageCounts = useMemo(() => {
    const counts = {};
    normalizedProjects.forEach((project) => {
      counts[project.id] = pageData.filter(
        (page) => page.projectId === project.id,
      ).length;
    });
    return counts;
  }, [pageData, normalizedProjects]);

  const filteredPages = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return pageData.filter((page) => {
      const matchesSearch =
        !term ||
        `${page.name} ${page.projectName} ${page.type} ${page.route}`
          .toLowerCase()
          .includes(term);
      const matchesProject =
        dashboardFilter === "all" ||
        dashboardFilter === "project" ||
        dashboardFilter === "recent" ||
        Number(dashboardFilter) === page.projectId;
      return matchesSearch && matchesProject;
    });
  }, [pageData, searchTerm, dashboardFilter]);

  const totalPages = pageData.length;
  const projectsWithPages = normalizedProjects.filter(
    (project) => projectPageCounts[project.id] > 0,
  ).length;
  const loginPages = pageData.filter((page) => page.type === "Login").length;
  const registerPages = pageData.filter(
    (page) => page.type === "Register",
  ).length;

  const projectEntries = normalizedProjects.map((project) => ({
    ...project,
    count: projectPageCounts[project.id] || 0,
    loginStatus: pageData.some(
      (page) => page.projectId === project.id && page.type === "Login",
    )
      ? "Configured"
      : "Missing",
    registerStatus: pageData.some(
      (page) => page.projectId === project.id && page.type === "Register",
    )
      ? "Configured"
      : "Missing",
    lastUpdated:
      pageData
        .filter((page) => page.projectId === project.id)
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0]
        ?.updatedAt || "2025-03-12T12:00:00.000Z",
  }));

  const selectedBuilderComponent =
    builderComponents.find(
      (component) => component.id === selectedComponentId,
    ) || builderComponents[0];

  const openProjectView = (projectId) => {
    setSelectedProjectId(projectId);
    if (onSelectProject) onSelectProject(projectId);
    setView("project");
    setDashboardFilter(String(projectId));
  };

  const updateBuilderComponent = (updates) => {
    setBuilderComponents((current) =>
      current.map((component) =>
        component.id === selectedComponentId
          ? { ...component, ...updates }
          : component,
      ),
    );
  };

  const addComponentToCanvas = (type) => {
    const componentMap = {
      heading: {
        id: `builder-${Date.now()}`,
        type: "heading",
        label: "Heading",
        text: "Welcome Back",
        size: 28,
        weight: 700,
        align: "center",
        color: "#f5f5f5",
      },
      paragraph: {
        id: `builder-${Date.now()}`,
        type: "paragraph",
        label: "Paragraph",
        text: "Secure access with a modern sign-in experience.",
        size: 14,
        weight: 400,
        align: "left",
        color: "#a8b5c6",
      },
      emailInput: {
        id: `builder-${Date.now()}`,
        type: "emailInput",
        label: "Email address",
        placeholder: "you@example.com",
        required: true,
        inputType: "email",
      },
      passwordInput: {
        id: `builder-${Date.now()}`,
        type: "passwordInput",
        label: "Password",
        placeholder: "Password",
        required: true,
        inputType: "password",
      },
      checkbox: {
        id: `builder-${Date.now()}`,
        type: "checkbox",
        label: "Remember me",
        checked: true,
      },
      button: {
        id: `builder-${Date.now()}`,
        type: "button",
        label: "Continue",
        variant: "primary",
        background: "#f5c84c",
        text: "#111827",
        radius: 12,
      },
      link: {
        id: `builder-${Date.now()}`,
        type: "link",
        label: "Need help?",
        href: "/support",
      },
      divider: {
        id: `builder-${Date.now()}`,
        type: "divider",
        label: "Divider",
        color: "#334155",
      },
      image: {
        id: `builder-${Date.now()}`,
        type: "image",
        label: "Logo",
        src: "",
        width: 180,
        height: 54,
        align: "center",
      },
    };

    const next = componentMap[type];
    if (!next) return;
    setBuilderComponents((current) => [...current, next]);
    setSelectedComponentId(next.id);
  };

  const reorderComponents = (fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return;
    setBuilderComponents((current) => {
      const items = [...current];
      const fromIndex = items.findIndex((item) => item.id === fromId);
      const toIndex = items.findIndex((item) => item.id === toId);
      if (fromIndex < 0 || toIndex < 0) return current;
      const [moved] = items.splice(fromIndex, 1);
      items.splice(toIndex, 0, moved);
      return items;
    });
  };

  const duplicateComponent = (componentId) => {
    const source = builderComponents.find(
      (component) => component.id === componentId,
    );
    if (!source) return;
    const clone = { ...source, id: `builder-${Date.now()}` };
    const next = [...builderComponents];
    const index = next.findIndex((component) => component.id === componentId);
    next.splice(index + 1, 0, clone);
    setBuilderComponents(next);
    setSelectedComponentId(clone.id);
  };

  const deleteComponent = (componentId) => {
    const next = builderComponents.filter(
      (component) => component.id !== componentId,
    );
    setBuilderComponents(next);
    if (next.length > 0) setSelectedComponentId(next[0].id);
  };

  const saveDraft = (isPublish = false) => {
    const pageName = workflow.pageName || workflow.pageType;
    const pageRoute =
      workflow.route ||
      `/${workflow.pageType.toLowerCase().replace(/\s+/g, "-")}`;
    const nextPage = {
      id: `auth-${Date.now()}`,
      projectId: workflow.projectId,
      projectName: currentProjectData?.name || "Sample Project",
      name: pageName,
      route: pageRoute,
      type: workflow.pageType,
      creationMode:
        workflow.creationMode === "custom" ? "Custom" : "System Generated",
      status: isPublish ? "Published" : "Draft",
      updatedAt: new Date().toISOString(),
    };

    setPageData((current) => [nextPage, ...current]);
    setDashboardFilter("all");
    setView("dashboard");
    setNotice(
      isPublish ? "Page published successfully." : "Draft saved successfully.",
    );
    setWorkflow((current) => ({ ...current, step: 1 }));
  };

  const renderSettingsPanel = () => {
    if (selectedTarget !== "component" && selectedTarget !== "page") {
      return (
        <div className="settings-panel">
          <div className="settings-header">
            <strong>Page Design</strong>
            <span>Background</span>
          </div>
          <label>
            Background type
            <select
              value={pageDesign.backgroundType}
              onChange={(event) =>
                setPageDesign((current) => ({
                  ...current,
                  backgroundType: event.target.value,
                }))
              }
            >
              <option value="solid">Solid color</option>
              <option value="gradient">Linear gradient</option>
              <option value="radial">Radial gradient</option>
              <option value="image">Background image</option>
            </select>
          </label>
          <label>
            Background color
            <input
              type="color"
              value="#0b0d12"
              onChange={(event) =>
                setPageDesign((current) => ({
                  ...current,
                  background: event.target.value,
                }))
              }
            />
          </label>
          <label>
            Overlay opacity
            <input
              type="range"
              min="0"
              max="100"
              value={Math.round((Number(pageDesign.overlay?.replace(/[^\d.]/g, "")) || 0) * 100)}
              onChange={(event) => {
                const opacity = Number(event.target.value) / 100;
                setPageDesign((current) => ({
                  ...current,
                  overlay: `rgba(14, 18, 29, ${opacity})`,
                }));
              }}
            />
          </label>
        </div>
      );
    }

    if (selectedTarget !== "component") {
      return (
        <div className="settings-panel">
          <div className="settings-header">
            <strong>Page Design</strong>
            <span>Background</span>
          </div>
          <div className="preset-grid">
            {backgroundPresets.map((preset) => (
              <button
                type="button"
                key={preset.id}
                className={`preset-card ${pageDesign.background === preset.background ? "selected" : ""}`}
                onClick={() =>
                  setPageDesign((current) => ({
                    ...current,
                    background: preset.background,
                    overlay: preset.overlay,
                  }))
                }
                style={{ background: preset.background }}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <label>
            Background image URL
            <input
              value={pageDesign.imageUrl || ""}
              onChange={(event) =>
                setPageDesign((current) => ({
                  ...current,
                  imageUrl: event.target.value,
                }))
              }
            />
          </label>
          <label>
            Card radius
            <input
              type="range"
              min="8"
              max="40"
              value={pageDesign.cardRadius}
              onChange={(event) =>
                setPageDesign((current) => ({
                  ...current,
                  cardRadius: Number(event.target.value),
                }))
              }
            />
          </label>
          <label>
            Card width
            <input
              type="number"
              min="320"
              max="620"
              value={pageDesign.width}
              onChange={(event) =>
                setPageDesign((current) => ({
                  ...current,
                  width: Number(event.target.value),
                }))
              }
            />
          </label>
        </div>
      );
    }

    if (!selectedBuilderComponent) return null;
    const componentType = selectedBuilderComponent.type;

    return (
      <div className="settings-panel">
        <div className="settings-header">
          <strong>{selectedBuilderComponent.label || "Component"}</strong>
          <span>{componentType}</span>
        </div>

        {(componentType === "heading" || componentType === "paragraph") && (
          <>
            <label>
              Text
              <input
                value={selectedBuilderComponent.text || ""}
                onChange={(event) =>
                  updateBuilderComponent({ text: event.target.value })
                }
              />
            </label>
            <label>
              Font size
              <input
                type="number"
                value={selectedBuilderComponent.size || 14}
                onChange={(event) =>
                  updateBuilderComponent({ size: Number(event.target.value) })
                }
              />
            </label>
            <label>
              Text color
              <input
                type="color"
                value={selectedBuilderComponent.color || "#f5f5f5"}
                onChange={(event) =>
                  updateBuilderComponent({ color: event.target.value })
                }
              />
            </label>
          </>
        )}

        {(componentType === "emailInput" ||
          componentType === "passwordInput") && (
          <>
            <label>
              Label
              <input
                value={selectedBuilderComponent.label || ""}
                onChange={(event) =>
                  updateBuilderComponent({ label: event.target.value })
                }
              />
            </label>
            <label>
              Placeholder
              <input
                value={selectedBuilderComponent.placeholder || ""}
                onChange={(event) =>
                  updateBuilderComponent({ placeholder: event.target.value })
                }
              />
            </label>
            <label className="checkbox-inline">
              <input
                type="checkbox"
                checked={Boolean(selectedBuilderComponent.required)}
                onChange={(event) =>
                  updateBuilderComponent({ required: event.target.checked })
                }
              />
              <span>Required</span>
            </label>
          </>
        )}

        {componentType === "button" && (
          <>
            <label>
              Label
              <input
                value={selectedBuilderComponent.label || ""}
                onChange={(event) =>
                  updateBuilderComponent({ label: event.target.value })
                }
              />
            </label>
            <label>
              Background
              <input
                type="color"
                value={selectedBuilderComponent.background || "#f5c84c"}
                onChange={(event) =>
                  updateBuilderComponent({ background: event.target.value })
                }
              />
            </label>
            <label>
              Text color
              <input
                type="color"
                value={selectedBuilderComponent.text || "#111827"}
                onChange={(event) =>
                  updateBuilderComponent({ text: event.target.value })
                }
              />
            </label>
          </>
        )}

        {componentType === "image" && (
          <>
            <label>
              Image URL
              <input
                value={selectedBuilderComponent.src || ""}
                onChange={(event) =>
                  updateBuilderComponent({ src: event.target.value })
                }
              />
            </label>
            <label>
              Width
              <input
                type="number"
                value={selectedBuilderComponent.width || 180}
                onChange={(event) =>
                  updateBuilderComponent({ width: Number(event.target.value) })
                }
              />
            </label>
            <label>
              Height
              <input
                type="number"
                value={selectedBuilderComponent.height || 54}
                onChange={(event) =>
                  updateBuilderComponent({ height: Number(event.target.value) })
                }
              />
            </label>
          </>
        )}

        {componentType === "checkbox" && (
          <label className="checkbox-inline">
            <input
              type="checkbox"
              checked={Boolean(selectedBuilderComponent.checked)}
              onChange={(event) =>
                updateBuilderComponent({ checked: event.target.checked })
              }
            />
            <span>Checked by default</span>
          </label>
        )}

        {componentType === "link" && (
          <label>
            Link text
            <input
              value={selectedBuilderComponent.label || ""}
              onChange={(event) =>
                updateBuilderComponent({ label: event.target.value })
              }
            />
          </label>
        )}
      </div>
    );
  };

  const renderCanvasComponent = (component) => {
    const baseClass = `component-node ${selectedComponentId === component.id ? "selected" : ""}`;

    switch (component.type) {
      case "heading":
        return (
          <div
            key={component.id}
            className={baseClass}
            onClick={() => setSelectedComponentId(component.id)}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", component.id)
            }
            onDrop={(event) => {
              event.preventDefault();
              reorderComponents(
                event.dataTransfer.getData("text/plain"),
                component.id,
              );
            }}
            onDragOver={(event) => event.preventDefault()}
          >
            <h2
              style={{
                fontSize: `${component.size || 28}px`,
                color: component.color || "#f5f5f5",
                textAlign: component.align || "center",
              }}
            >
              {component.text || "Heading"}
            </h2>
          </div>
        );
      case "paragraph":
        return (
          <div
            key={component.id}
            className={baseClass}
            onClick={() => setSelectedComponentId(component.id)}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", component.id)
            }
            onDrop={(event) => {
              event.preventDefault();
              reorderComponents(
                event.dataTransfer.getData("text/plain"),
                component.id,
              );
            }}
            onDragOver={(event) => event.preventDefault()}
          >
            <p
              style={{
                fontSize: `${component.size || 14}px`,
                color: component.color || "#a8b5c6",
                textAlign: component.align || "left",
              }}
            >
              {component.text || "Paragraph"}
            </p>
          </div>
        );
      case "emailInput":
      case "passwordInput":
        return (
          <div
            key={component.id}
            className={baseClass}
            onClick={() => setSelectedComponentId(component.id)}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", component.id)
            }
            onDrop={(event) => {
              event.preventDefault();
              reorderComponents(
                event.dataTransfer.getData("text/plain"),
                component.id,
              );
            }}
            onDragOver={(event) => event.preventDefault()}
          >
            <label className="input-label">{component.label || "Field"}</label>
            <div className="mock-input">
              {component.placeholder || "Enter value"}
            </div>
          </div>
        );
      case "checkbox":
        return (
          <div
            key={component.id}
            className={baseClass}
            onClick={() => setSelectedComponentId(component.id)}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", component.id)
            }
            onDrop={(event) => {
              event.preventDefault();
              reorderComponents(
                event.dataTransfer.getData("text/plain"),
                component.id,
              );
            }}
            onDragOver={(event) => event.preventDefault()}
          >
            <label className="checkbox-row">
              <input
                type="checkbox"
                readOnly
                checked={Boolean(component.checked)}
              />
              <span>{component.label || "Checkbox"}</span>
            </label>
          </div>
        );
      case "button":
        return (
          <div
            key={component.id}
            className={baseClass}
            onClick={() => setSelectedComponentId(component.id)}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", component.id)
            }
            onDrop={(event) => {
              event.preventDefault();
              reorderComponents(
                event.dataTransfer.getData("text/plain"),
                component.id,
              );
            }}
            onDragOver={(event) => event.preventDefault()}
          >
            <button
              type="button"
              className="builder-button"
              style={{
                background: component.background || "#f5c84c",
                color: component.text || "#111827",
                borderRadius: `${component.radius || 12}px`,
              }}
            >
              {component.label || "Continue"}
            </button>
          </div>
        );
      case "link":
        return (
          <div
            key={component.id}
            className={baseClass}
            onClick={() => setSelectedComponentId(component.id)}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", component.id)
            }
            onDrop={(event) => {
              event.preventDefault();
              reorderComponents(
                event.dataTransfer.getData("text/plain"),
                component.id,
              );
            }}
            onDragOver={(event) => event.preventDefault()}
          >
            <a href={component.href || "/login"} className="builder-link">
              {component.label || "Link"}
            </a>
          </div>
        );
      case "divider":
        return (
          <div
            key={component.id}
            className={baseClass}
            onClick={() => setSelectedComponentId(component.id)}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", component.id)
            }
            onDrop={(event) => {
              event.preventDefault();
              reorderComponents(
                event.dataTransfer.getData("text/plain"),
                component.id,
              );
            }}
            onDragOver={(event) => event.preventDefault()}
          >
            <div
              className="builder-divider"
              style={{ background: component.color || "#334155" }}
            />
          </div>
        );
      case "image":
        return (
          <div
            key={component.id}
            className={baseClass}
            onClick={() => setSelectedComponentId(component.id)}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", component.id)
            }
            onDrop={(event) => {
              event.preventDefault();
              reorderComponents(
                event.dataTransfer.getData("text/plain"),
                component.id,
              );
            }}
            onDragOver={(event) => event.preventDefault()}
          >
            <div
              className="builder-image-wrap"
              style={{
                width: `${component.width || 180}px`,
                height: `${component.height || 54}px`,
              }}
            >
              {component.src ? (
                <img src={component.src} alt={component.label || "Logo"} />
              ) : (
                <span>Logo</span>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderDashboard = () => (
    <div className="auth-pages-shell">
      <div className="ud-page-actions auth-header-row">
        <div>
          <div className="ud-breadcrumb">
            <span>Console</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-active">Authentication Pages</span>
          </div>
          <h2>Authentication Pages</h2>
          <p>
            Manage login, registration, password recovery, and other
            authentication pages across your connected projects.
          </p>
        </div>
        <button
          type="button"
          className="ud-primary-button"
          onClick={() => {
            setView("create");
            setWorkflow((current) => ({ ...current, step: 1 }));
          }}
        >
          <Plus size={16} />
          <span>Create Auth Page</span>
        </button>
      </div>

      <div className="ud-kpi-grid">
        {[
          { label: "Total Auth Pages", value: totalPages, icon: ShieldCheck },
          {
            label: "Projects with Pages",
            value: projectsWithPages,
            icon: FolderKanban,
          },
          { label: "Login Pages", value: loginPages, icon: Lock },
          { label: "Register Pages", value: registerPages, icon: UserRound },
        ].map((card) => (
          <div key={card.label} className="ud-kpi-card glass-panel-hover">
            <div className="ud-kpi-icon-box">
              <card.icon size={18} />
            </div>
            <div className="ud-kpi-info">
              <div className="ud-kpi-header-row">
                <span>{card.label}</span>
                <MoreHorizontal size={14} className="more-icon" />
              </div>
              <strong>{card.value}</strong>
              <div className="ud-kpi-trend">
                <CheckCircle2 size={12} className="trend-icon" />
                <small>Live</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="auth-table-toolbar">
        <div className="auth-tab-switch">
          {[
            { value: "all", label: "All Auth Pages" },
            { value: "project", label: "By Project" },
            { value: "recent", label: "Recently Updated" },
          ].map((tab) => (
            <button
              type="button"
              key={tab.value}
              className={dashboardFilter === tab.value ? "active" : ""}
              onClick={() => {
                if (tab.value === "project") {
                  setView("project");
                  return;
                }
                setDashboardFilter(tab.value);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="auth-filter-group">
          <div className="auth-search-box">
            <Search size={15} />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search pages or projects"
            />
          </div>
          <select
            value={dashboardFilter}
            onChange={(event) => setDashboardFilter(event.target.value)}
          >
            <option value="all">All projects</option>
            {normalizedProjects.map((project) => (
              <option key={project.id} value={String(project.id)}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="custom-table-wrap glass-panel">
        <table className="auth-page-table">
          <thead>
            <tr>
              <th>Page</th>
              <th>Project</th>
              <th>Type</th>
              <th>Creation Mode</th>
              <th>Status</th>
              <th>Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPages.length > 0 ? (
              filteredPages.map((page) => (
                <tr key={page.id}>
                  <td>
                    <div className="page-name-cell">
                      <div className="page-badge">
                        <ShieldCheck size={14} />
                      </div>
                      <div>
                        <strong>{page.name}</strong>
                        <small>{page.route}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="project-link"
                      onClick={(event) => {
                        event.stopPropagation();
                        openProjectView(page.projectId);
                      }}
                    >
                      {page.projectName}
                    </button>
                  </td>
                  <td>{page.type}</td>
                  <td>{page.creationMode}</td>
                  <td>
                    <span
                      className={`status-pill ${page.status.toLowerCase()}`}
                    >
                      {page.status}
                    </span>
                  </td>
                  <td>{formatDate(page.updatedAt)}</td>
                  <td>
                    <div
                      className="row-actions"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProjectId(page.projectId);
                          setView("project");
                        }}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProjectId(page.projectId);
                          setWorkflow({
                            ...workflow,
                            pageType: page.type,
                            projectId: page.projectId,
                            pageName: page.name,
                            route: page.route,
                            creationMode:
                              page.creationMode === "Custom"
                                ? "custom"
                                : "system",
                          });
                          setView("create");
                        }}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDialog({
                            type: "delete",
                            pageId: page.id,
                            pageName: page.name,
                          })
                        }
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7}>
                  <div className="empty-state">
                    <ShieldCheck size={28} />
                    <h4>No auth pages match your search.</h4>
                    <button
                      type="button"
                      className="ud-primary-button"
                      onClick={() => {
                        setView("create");
                        setWorkflow((current) => ({ ...current, step: 1 }));
                      }}
                    >
                      <Plus size={16} />
                      <span>Create Auth Page</span>
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {dialog && (
        <div className="modal-backdrop" onClick={() => setDialog(null)}>
          <div
            className="confirmation-modal glass-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <h3>Delete auth page?</h3>
            <p>
              Are you sure you want to delete <strong>{dialog.pageName}</strong>
              ? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setDialog(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="ud-primary-button"
                onClick={() => {
                  setPageData((current) =>
                    current.filter((page) => page.id !== dialog.pageId),
                  );
                  setDialog(null);
                  setNotice("Auth page deleted.");
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderProjectOverview = () => (
    <div className="auth-pages-shell">
      <div className="ud-page-actions auth-header-row">
        <div>
          <div className="ud-breadcrumb">
            <span>Console</span>
            <span className="crumb-sep">/</span>
            <span>Authentication Pages</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-active">
              {currentProjectData?.name || "Project"}
            </span>
          </div>
          <h2>{currentProjectData?.name || "Project"}</h2>
          <p>
            {currentProjectData?.description ||
              "Manage your connected auth pages."}
          </p>
        </div>
        <div className="inline-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() => setView("dashboard")}
          >
            Back to All Auth Pages
          </button>
          <button
            type="button"
            className="ud-primary-button"
            onClick={() => {
              setView("create");
              setWorkflow((current) => ({
                ...current,
                projectId: selectedProjectId,
                step: 1,
              }));
            }}
          >
            <Plus size={16} />
            <span>Create Auth Page</span>
          </button>
        </div>
      </div>

      <div className="project-grid">
        {projectEntries.map((project) => (
          <div
            key={project.id}
            className={`project-card ${selectedProjectId === project.id ? "selected" : ""}`}
          >
            <div className="project-card-top">
              <div className="project-avatar">
                {project.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <strong>{project.name}</strong>
                <small>{project.description}</small>
              </div>
            </div>
            <div className="project-card-stats">
              <span>{project.count} pages</span>
              <span>{project.loginStatus}</span>
              <span>{project.registerStatus}</span>
            </div>
            <div className="project-card-meta">
              <span>Updated {formatDate(project.lastUpdated)}</span>
            </div>
            <div className="project-card-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => openProjectView(project.id)}
              >
                View Pages
              </button>
              <button
                type="button"
                className="ud-primary-button"
                onClick={() => {
                  setSelectedProjectId(project.id);
                  setView("create");
                }}
              >
                Create Auth Page
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="auth-table-toolbar compact">
        <div className="auth-tab-switch">
          {[
            { value: "all", label: "All Pages" },
            { value: "Login", label: "Login" },
            { value: "Register", label: "Registration" },
            { value: "Forgot Password", label: "Password Recovery" },
            { value: "Email Verification", label: "Verification" },
          ].map((tab) => (
            <button
              type="button"
              key={tab.value}
              className={dashboardFilter === tab.value ? "active" : ""}
              onClick={() => setDashboardFilter(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="custom-table-wrap glass-panel">
        <table className="auth-page-table">
          <thead>
            <tr>
              <th>Page</th>
              <th>Route</th>
              <th>Type</th>
              <th>Creation Mode</th>
              <th>Status</th>
              <th>Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageData
              .filter(
                (page) =>
                  page.projectId === selectedProjectId &&
                  (dashboardFilter === "all" || dashboardFilter === page.type),
              )
              .map((page) => (
                <tr key={page.id}>
                  <td>{page.name}</td>
                  <td>{page.route}</td>
                  <td>{page.type}</td>
                  <td>{page.creationMode}</td>
                  <td>
                    <span
                      className={`status-pill ${page.status.toLowerCase()}`}
                    >
                      {page.status}
                    </span>
                  </td>
                  <td>{formatDate(page.updatedAt)}</td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        onClick={() => setNotice(`Preview for ${page.name}`)}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setWorkflow({
                            ...workflow,
                            pageType: page.type,
                            projectId: page.projectId,
                            pageName: page.name,
                            route: page.route,
                            creationMode:
                              page.creationMode === "Custom"
                                ? "custom"
                                : "system",
                          });
                          setView("create");
                        }}
                      >
                        <Pencil size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCreateFlow = () => (
    <div className="auth-pages-shell">
      <div className="ud-page-actions auth-header-row">
        <div>
          <div className="ud-breadcrumb">
            <span>Console</span>
            <span className="crumb-sep">/</span>
            <span>Authentication Pages</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-active">Create</span>
          </div>
          <h2>Create Auth Page</h2>
          <p>Choose a project, page type, and generation mode.</p>
        </div>
      </div>

      <div className="workflow-shell glass-panel">
        <div className="workflow-stepper">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`step-pill ${workflow.step === step ? "active" : ""} ${workflow.step > step ? "complete" : ""}`}
            >
              <span>{step}</span>
              <small>
                {["Project", "Page Type", "Page Mode", "Preview"][step - 1]}
              </small>
            </div>
          ))}
        </div>

        {workflow.step === 1 && (
          <div className="workflow-panel">
            <h3>Select Project</h3>
            <div className="project-selector-grid">
              {normalizedProjects.map((project) => (
                <button
                  type="button"
                  key={project.id}
                  className={`project-choice ${workflow.projectId === project.id ? "selected" : ""}`}
                  onClick={() => {
                    setWorkflow((current) => ({
                      ...current,
                      projectId: project.id,
                    }));
                    setSelectedProjectId(project.id);
                  }}
                >
                  <strong>{project.name}</strong>
                  <small>{project.description}</small>
                </button>
              ))}
            </div>
            <div className="workflow-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setView("dashboard")}
              >
                Cancel
              </button>
              <button
                type="button"
                className="ud-primary-button"
                disabled={!workflow.projectId}
                onClick={() =>
                  setWorkflow((current) => ({ ...current, step: 2 }))
                }
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {workflow.step === 2 && (
          <div className="workflow-panel">
            <h3>Choose Page Type</h3>
            <div className="type-option-grid">
              {pageTypeOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    type="button"
                    key={option.value}
                    className={`type-option ${workflow.pageType === option.value ? "selected" : ""}`}
                    onClick={() =>
                      setWorkflow((current) => ({
                        ...current,
                        pageType: option.value,
                        pageName: option.value,
                        route: `/${option.value.toLowerCase().replace(/\s+/g, "-")}`,
                        title:
                          option.value === "Login"
                            ? "Welcome Back"
                            : option.value === "Register"
                              ? "Create Account"
                              : option.value === "Forgot Password"
                                ? "Reset Access"
                                : option.value === "Reset Password"
                                  ? "Set a New Password"
                                  : "Verify Your Email",
                        subtitle: option.description,
                      }))
                    }
                  >
                    <Icon size={18} />
                    <div>
                      <strong>{option.value}</strong>
                      <small>{option.description}</small>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="workflow-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setWorkflow((current) => ({ ...current, step: 1 }))
                }
              >
                Back
              </button>
              <button
                type="button"
                className="ud-primary-button"
                onClick={() =>
                  setWorkflow((current) => ({ ...current, step: 3 }))
                }
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {workflow.step === 3 && (
          <div className="workflow-panel">
            <h3>Choose How to Create the Page</h3>
            <div className="mode-option-grid">
              {[
                {
                  id: "system",
                  title: "System Generated Pages",
                  description:
                    "Generate a ready-to-use authentication page with secure default fields and responsive styling.",
                  bullets: [
                    "Quick setup",
                    "Responsive by default",
                    "Secure defaults",
                  ],
                },
                {
                  id: "custom",
                  title: "Custom Pages",
                  description:
                    "Build your own authentication page using a visual editor and configurable components.",
                  bullets: [
                    "Drag and drop",
                    "Branding controls",
                    "Live preview",
                  ],
                },
              ].map((option) => (
                <button
                  type="button"
                  key={option.id}
                  className={`mode-option ${workflow.creationMode === option.id ? "selected" : ""}`}
                  onClick={() =>
                    setWorkflow((current) => ({
                      ...current,
                      creationMode: option.id,
                    }))
                  }
                >
                  <div className="mode-option-heading">
                    <Wand2 size={18} />
                    <strong>{option.title}</strong>
                  </div>
                  <small>{option.description}</small>
                  <ul>
                    {option.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
            <div className="workflow-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setWorkflow((current) => ({ ...current, step: 2 }))
                }
              >
                Back
              </button>
              <button
                type="button"
                className="ud-primary-button"
                onClick={() => {
                  if (workflow.creationMode === "custom") {
                    setBuilderComponents(createDefaultBuilder());
                    setSelectedComponentId("builder-3");
                    setView("builder");
                  } else {
                    setWorkflow((current) => ({ ...current, step: 4 }));
                  }
                }}
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {workflow.step === 4 && (
          <div className="workflow-panel preview-panel">
            <h3>Preview and Save</h3>
            <div className="preview-card">
              <div className="preview-card-inner">
                <div className="preview-brand">
                  <ShieldCheck size={18} /> Solom Services
                </div>
                <h4>{workflow.title || "Welcome Back"}</h4>
                <p>{workflow.subtitle || "Log in to continue"}</p>
                <div className="preview-form-stub">
                  <div className="stub-input">Email address</div>
                  <div className="stub-input">Password</div>
                  <button type="button" className="preview-submit">
                    {workflow.pageType === "Register"
                      ? "Create Account"
                      : workflow.pageType === "Forgot Password"
                        ? "Send Reset Link"
                        : workflow.pageType === "Reset Password"
                          ? "Reset Password"
                          : workflow.pageType === "Email Verification"
                            ? "Verify Email"
                            : "Log In"}
                  </button>
                </div>
              </div>
            </div>
            <div className="workflow-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setWorkflow((current) => ({ ...current, step: 3 }))
                }
              >
                Back
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={() => saveDraft(false)}
              >
                Save Draft
              </button>
              <button
                type="button"
                className="ud-primary-button"
                onClick={() => saveDraft(true)}
              >
                Publish
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderBuilder = () => (
    <div className="auth-pages-shell">
      <div className="ud-page-actions auth-header-row">
        <div>
          <div className="ud-breadcrumb">
            <span>Console</span>
            <span className="crumb-sep">/</span>
            <span>Authentication Pages</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-active">
              {currentProjectData?.name || "Project"}
            </span>
            <span className="crumb-sep">/</span>
            <span className="crumb-active">Edit Page</span>
          </div>
          <h2>{workflow.pageName || "Custom Page"}</h2>
          <p>
            {workflow.pageType}{" "}
            <span className="status-pill custom">Custom</span>
          </p>
        </div>
        <div className="inline-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() => setView("dashboard")}
          >
            Preview
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => saveDraft(false)}
          >
            <Save size={14} /> Save Draft
          </button>
          <button
            type="button"
            className="ud-primary-button"
            onClick={() => saveDraft(true)}
          >
            Publish
          </button>
        </div>
      </div>

      <div className="builder-shell">
        <aside className="builder-sidebar left-panel glass-panel">
          <div className="panel-header">
            <h4>Component Library</h4>
            <Search size={16} />
          </div>
          <div className="library-search-box">
            <Search size={14} />
            <input
              value={librarySearch}
              onChange={(event) => setLibrarySearch(event.target.value)}
              placeholder="Search components"
            />
          </div>

          {componentLibraryGroups
            .filter((group) =>
              group.items.some((item) =>
                item.label.toLowerCase().includes(librarySearch.toLowerCase()),
              ),
            )
            .map((group) => (
              <div key={group.id} className="component-group">
                <button
                  type="button"
                  className="group-toggle"
                  onClick={() =>
                    setExpandedCategory((current) =>
                      current === group.id ? "" : group.id,
                    )
                  }
                >
                  <span>{group.label}</span>
                  <ChevronDown size={14} />
                </button>
                {expandedCategory === group.id && (
                  <div className="group-items">
                    {group.items.map(({ type, label, icon: Icon }) => (
                      <button
                        type="button"
                        key={type}
                        className="library-item"
                        draggable
                        onDragStart={(event) =>
                          event.dataTransfer.setData("text/plain", type)
                        }
                        onClick={() => addComponentToCanvas(type)}
                      >
                        <Icon size={16} />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
        </aside>

        <div className="builder-canvas-shell glass-panel">
          <div className="canvas-toolbar">
            <div className="canvas-title">
              {workflow.pageName || "Custom Page"}
            </div>
            <div className="viewport-switcher">
              {[
                { value: "desktop", icon: Monitor },
                { value: "tablet", icon: Tablet },
                { value: "mobile", icon: Smartphone },
              ].map(({ value, icon: Icon }) => (
                <button
                  type="button"
                  key={value}
                  className={viewport === value ? "selected" : ""}
                  onClick={() => setViewport(value)}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          <div className="selection-targets">
            {[
              { value: "page", label: "Page" },
              { value: "background", label: "Background" },
              { value: "card", label: "Card" },
              { value: "component", label: "Component" },
            ].map((target) => (
              <button
                type="button"
                key={target.value}
                className={selectedTarget === target.value ? "selected" : ""}
                onClick={() => setSelectedTarget(target.value)}
              >
                {target.label}
              </button>
            ))}
          </div>

          <div
            className={`page-preview-box ${viewport}`}
            style={{
              background: pageDesign.background,
              position: "relative",
              overflow: "hidden",
            }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              const droppedType = event.dataTransfer.getData("text/plain");
              if (droppedType) addComponentToCanvas(droppedType);
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: pageDesign.overlay || "rgba(14, 18, 29, 0.62)",
                backdropFilter: pageDesign.blur ? `blur(${pageDesign.blur}px)` : "none",
              }}
            />
            <div
              className="auth-editor-shell"
              style={{
                position: "relative",
                zIndex: 1,
                width: `${pageDesign.width}px`,
                maxWidth: "100%",
                margin: "0 auto",
                background: pageDesign.cardBackground || "rgba(15, 19, 29, 0.86)",
                borderRadius: `${pageDesign.cardRadius}px`,
                boxShadow: pageDesign.shadow || "0 24px 60px rgba(0, 0, 0, 0.32)",
                padding: "28px 22px",
              }}
            >
              {builderComponents.length > 0 ? (
                builderComponents.map((component) =>
                  renderCanvasComponent(component),
                )
              ) : (
                <div className="empty-canvas">
                  Drop components to build your auth page.
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="builder-sidebar right-panel glass-panel">
          <div className="panel-header">
            <h4>Properties</h4>
          </div>
          {renderSettingsPanel()}
          {selectedTarget === "component" && (
            <div className="component-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => duplicateComponent(selectedBuilderComponent?.id)}
              >
                Duplicate
              </button>
              <button
                type="button"
                className="secondary-button danger"
                onClick={() => deleteComponent(selectedBuilderComponent?.id)}
              >
                Delete
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );

  return (
    <div className="ud-content animate-fade-in">
      <AnimatedBackground variant="security" />
      {notice && <div className="toast-success">{notice}</div>}
      {view === "dashboard" && renderDashboard()}
      {view === "project" && renderProjectOverview()}
      {view === "create" && renderCreateFlow()}
      {view === "builder" && renderBuilder()}
    </div>
  );
}
