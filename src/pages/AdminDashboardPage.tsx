import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLogout } from "../hooks/useAuth";
import { useAuth } from "../contexts/AuthContext";
import {
  useDashboardStats,
  useAdminProjects,
  useCreateProject,
  useUpdateProject,
  useDeleteProject,
} from "../hooks/useAdmin";
import { Button } from "../components/ui/Button";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ProjectForm } from "../components/admin/ProjectForm";
import { ContactsManagement } from "../components/admin/ContactsManagement";
import { CategoriesManagement } from "../components/admin/CategoriesManagement";
import type { Project } from "../types";

type ActiveView =
  | "dashboard"
  | "projects"
  | "categories"
  | "contacts"
  | "create-project"
  | "edit-project";

interface ProjectFormData {
  title: string;
  category: string;
  description: string;
  fullDescription?: string;
  client?: string;
  year: string;
  services: string[];
  isPublished: boolean;
  sortOrder: number;
}

export const AdminDashboardPage: React.FC = () => {
  const { user, isLoading: authLoading } = useAuth();
  const logoutMutation = useLogout();
  const { data: dashboardStats, isLoading: statsLoading } = useDashboardStats();
  const { data: projectsData, isLoading: projectsLoading } = useAdminProjects({
    limit: 10,
  });

  // CRUD mutations
  const createProjectMutation = useCreateProject();
  const updateProjectMutation = useUpdateProject();
  const deleteProjectMutation = useDeleteProject();

  const [activeView, setActiveView] = useState<ActiveView>("dashboard");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const handleCreateProject = async (
    data: ProjectFormData,
    coverImage?: File,
    images?: File[]
  ) => {
    try {
      // Create FormData for multipart upload
      const formData = new FormData();

      // Add text fields
      formData.append("title", data.title);
      formData.append("category", data.category);
      formData.append("description", data.description);
      if (data.fullDescription) {
        formData.append("fullDescription", data.fullDescription);
      }
      if (data.client) {
        formData.append("client", data.client);
      }
      formData.append("year", data.year);
      formData.append("services", JSON.stringify(data.services));
      formData.append("isPublished", data.isPublished.toString());
      formData.append("sortOrder", data.sortOrder.toString());

      // Add cover image
      if (coverImage) {
        formData.append("coverImage", coverImage);
      }

      // Add additional images
      if (images && images.length > 0) {
        images.forEach((image) => {
          formData.append("images", image);
        });
      }

      await createProjectMutation.mutateAsync({ projectData: formData });
      setActiveView("projects");
    } catch (error) {
      console.error("Failed to create project:", error);
    }
  };

  const handleEditProject = async (
    data: ProjectFormData,
    coverImage?: File,
    images?: File[]
  ) => {
    if (!selectedProjectId) return;

    try {
      // Create FormData for multipart upload
      const formData = new FormData();

      // Add text fields
      formData.append("title", data.title);
      formData.append("category", data.category);
      formData.append("description", data.description);
      if (data.fullDescription) {
        formData.append("fullDescription", data.fullDescription);
      }
      if (data.client) {
        formData.append("client", data.client);
      }
      formData.append("year", data.year);
      formData.append("isPublished", data.isPublished.toString());
      formData.append("sortOrder", data.sortOrder.toString());

      data.services.forEach((service) => {
        formData.append("services", service.trim());
      });

      // Add cover image if provided
      if (coverImage) {
        formData.append("coverImage", coverImage);
      }

      // Add additional images if provided
      if (images && images.length > 0) {
        images.forEach((image) => {
          formData.append("images", image);
        });
      }

      await updateProjectMutation.mutateAsync({
        id: selectedProjectId,
        projectData: formData,
      });
      setActiveView("projects");
      setSelectedProjectId(null);
    } catch (error) {
      console.error("Failed to update project:", error);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    if (
      window.confirm(
        "Are you sure you want to delete this project? This action cannot be undone."
      )
    ) {
      try {
        await deleteProjectMutation.mutateAsync(projectId);
      } catch (error) {
        console.error("Failed to delete project:", error);
      }
    }
  };

  const handleDragStart = (e: React.DragEvent, projectId: string) => {
    e.dataTransfer.setData("text/plain", projectId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetProjectId: string) => {
    e.preventDefault();
    const draggedProjectId = e.dataTransfer.getData("text/plain");

    if (draggedProjectId === targetProjectId) return;

    // Find the projects
    const projects = projectsData?.data?.projects || [];
    const draggedProject = projects.find(
      (p: Project) => p._id === draggedProjectId
    );
    const targetProject = projects.find(
      (p: Project) => p._id === targetProjectId
    );

    if (!draggedProject || !targetProject) return;

    try {
      // Swap sort orders
      const draggedSortOrder = draggedProject.sortOrder;
      const targetSortOrder = targetProject.sortOrder;

      // Update both projects
      await Promise.all([
        updateProjectMutation.mutateAsync({
          id: draggedProjectId,
          projectData: (() => {
            const formData = new FormData();
            formData.append("sortOrder", targetSortOrder.toString());
            return formData;
          })(),
        }),
        updateProjectMutation.mutateAsync({
          id: targetProjectId,
          projectData: (() => {
            const formData = new FormData();
            formData.append("sortOrder", draggedSortOrder.toString());
            return formData;
          })(),
        }),
      ]);
    } catch (error) {
      console.error("Failed to reorder projects:", error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const renderMainContent = () => {
    switch (activeView) {
      case "create-project":
        return (
          <ProjectForm
            onSubmit={handleCreateProject}
            onCancel={() => setActiveView("dashboard")}
            isLoading={createProjectMutation.isPending}
          />
        );

      case "edit-project": {
        const projectToEdit = projectsData?.data?.projects?.find(
          (p: Project) => p._id === selectedProjectId
        );
        return (
          <ProjectForm
            project={projectToEdit}
            onSubmit={handleEditProject}
            onCancel={() => setActiveView("projects")}
            isLoading={updateProjectMutation.isPending}
          />
        );
      }

      case "projects":
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-light text-white">Projects</h2>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400">
                  Drag rows to reorder projects
                </span>
                <Button
                  onClick={() => setActiveView("create-project")}
                  className="bg-yellow-600 hover:bg-yellow-700"
                >
                  Create New Project
                </Button>
              </div>
            </div>

            {projectsLoading ? (
              <div className="flex justify-center py-8">
                <LoadingSpinner size="lg" />
              </div>
            ) : (
              <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-800">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                          Project
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                          Created
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {projectsData?.data?.projects
                        ?.sort(
                          (a: Project, b: Project) => a.sortOrder - b.sortOrder
                        )
                        ?.map((project: Project) => (
                          <tr
                            key={project._id}
                            className="hover:bg-gray-800 cursor-move"
                            draggable
                            onDragStart={(e) => handleDragStart(e, project._id)}
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, project._id)}
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="mr-3 text-gray-500 cursor-grab">
                                  ⋮⋮
                                </div>
                                <img
                                  src={project.coverImage}
                                  alt={project.title}
                                  className="w-10 h-10 rounded-lg object-cover mr-3"
                                />
                                <div>
                                  <div className="text-sm font-medium text-white">
                                    {project.title}
                                  </div>
                                  <div className="text-sm text-gray-400">
                                    {project.client || "No client"}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                              {project.category}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  project.isPublished
                                    ? "bg-green-900 text-green-300"
                                    : "bg-yellow-900 text-yellow-300"
                                }`}
                              >
                                {project.isPublished ? "Published" : "Draft"}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                              {new Date(project.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <Button
                                onClick={() => {
                                  setSelectedProjectId(project._id);
                                  setActiveView("edit-project");
                                }}
                                variant="outline"
                                size="sm"
                                className="mr-2"
                              >
                                Edit
                              </Button>
                              <Button
                                onClick={() => handleDeleteProject(project._id)}
                                variant="outline"
                                size="sm"
                                className="text-red-400 border-red-400 hover:bg-red-900"
                                disabled={deleteProjectMutation.isPending}
                              >
                                {deleteProjectMutation.isPending ? (
                                  <LoadingSpinner size="sm" />
                                ) : (
                                  "Delete"
                                )}
                              </Button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {(!projectsData?.data?.projects ||
                  projectsData.data.projects.length === 0) && (
                  <div className="text-center py-8">
                    <p className="text-gray-400">No projects found</p>
                    <Button
                      onClick={() => setActiveView("create-project")}
                      className="mt-4 bg-yellow-600 hover:bg-yellow-700"
                    >
                      Create Your First Project
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        );

      case "categories":
        return <CategoriesManagement />;

      case "contacts":
        return <ContactsManagement />;

      default:
        return (
          <div>
            {/* Dashboard Overview */}
            <div className="mb-8">
              <h2 className="text-2xl font-light text-white mb-6">
                Dashboard Overview
              </h2>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h3 className="text-gray-400 text-sm font-medium">
                    Total Projects
                  </h3>
                  <p className="text-2xl font-light text-white mt-2">
                    {statsLoading
                      ? "-"
                      : dashboardStats?.data?.overview?.projects?.total || 0}
                  </p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h3 className="text-gray-400 text-sm font-medium">
                    Published
                  </h3>
                  <p className="text-2xl font-light text-white mt-2">
                    {statsLoading
                      ? "-"
                      : dashboardStats?.data?.overview?.projects?.published ||
                        0}
                  </p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h3 className="text-gray-400 text-sm font-medium">
                    Categories
                  </h3>
                  <p className="text-2xl font-light text-white mt-2">
                    {statsLoading
                      ? "-"
                      : dashboardStats?.data?.overview?.categories || 0}
                  </p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h3 className="text-gray-400 text-sm font-medium">
                    Total Messages
                  </h3>
                  <p className="text-2xl font-light text-white mt-2">
                    {statsLoading
                      ? "-"
                      : dashboardStats?.data?.overview?.contacts?.total || 0}
                  </p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h3 className="text-gray-400 text-sm font-medium">
                    New Messages
                  </h3>
                  <p className="text-2xl font-light text-white mt-2">
                    {statsLoading
                      ? "-"
                      : dashboardStats?.data?.overview?.contacts?.new || 0}
                  </p>
                  {!statsLoading &&
                    (dashboardStats?.data?.overview?.contacts?.new || 0) >
                      0 && (
                      <div className="mt-1">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-400">
                          Needs attention
                        </span>
                      </div>
                    )}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h3 className="text-xl font-light text-white mb-4">
                Quick Actions
              </h3>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => setActiveView("create-project")}
                  className="bg-yellow-600 hover:bg-yellow-700"
                >
                  Create New Project
                </Button>
                <Button
                  onClick={() => setActiveView("projects")}
                  variant="outline"
                >
                  Manage Projects
                </Button>
                <Button
                  onClick={() => setActiveView("categories")}
                  variant="outline"
                >
                  Manage Categories
                </Button>
                <Button
                  onClick={() => setActiveView("contacts")}
                  variant="outline"
                >
                  View Messages
                  {!statsLoading &&
                    (dashboardStats?.data?.overview?.contacts?.new || 0) >
                      0 && (
                      <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs bg-blue-500 text-white rounded-full">
                        {dashboardStats?.data?.overview?.contacts?.new}
                      </span>
                    )}
                </Button>
              </div>
            </div>

            {/* Recent Projects */}
            <div>
              <h3 className="text-xl font-light text-white mb-4">
                Recent Projects
              </h3>
              <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
                {projectsLoading ? (
                  <div className="flex justify-center py-4">
                    <LoadingSpinner />
                  </div>
                ) : projectsData?.data?.projects &&
                  projectsData.data.projects.length > 0 ? (
                  <div className="space-y-4">
                    {projectsData.data.projects
                      .slice(0, 5)
                      .map((project: Project) => (
                        <div
                          key={project._id}
                          className="flex items-center justify-between p-4 bg-gray-800 rounded-lg"
                        >
                          <div className="flex items-center">
                            <img
                              src={project.coverImage}
                              alt={project.title}
                              className="w-12 h-12 rounded-lg object-cover mr-4"
                            />
                            <div>
                              <h4 className="text-white font-medium">
                                {project.title}
                              </h4>
                              <p className="text-gray-400 text-sm">
                                {project.category}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                project.isPublished
                                  ? "bg-green-900 text-green-300"
                                  : "bg-yellow-900 text-yellow-300"
                              }`}
                            >
                              {project.isPublished ? "Published" : "Draft"}
                            </span>
                            <Button
                              onClick={() => {
                                setSelectedProjectId(project._id);
                                setActiveView("edit-project");
                              }}
                              variant="outline"
                              size="sm"
                            >
                              Edit
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-center py-8">
                    No projects yet. Create your first project to get started!
                  </p>
                )}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-light text-white">Portfolio Admin</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300 text-sm">
                Welcome, {user?.email}
              </span>
              <Button
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                variant="outline"
                size="sm"
              >
                {logoutMutation.isPending ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  "Logout"
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 bg-gray-900 min-h-screen border-r border-gray-800">
          <div className="p-6">
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setActiveView("dashboard")}
                  className={`w-full flex items-center px-4 py-2 text-left rounded-lg transition-colors ${
                    activeView === "dashboard"
                      ? "text-white bg-gray-800"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  <span className="ml-3">Dashboard</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView("projects")}
                  className={`w-full flex items-center px-4 py-2 text-left rounded-lg transition-colors ${
                    activeView === "projects" ||
                    activeView === "create-project" ||
                    activeView === "edit-project"
                      ? "text-white bg-gray-800"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  <span className="ml-3">Projects</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView("categories")}
                  className={`w-full flex items-center px-4 py-2 text-left rounded-lg transition-colors ${
                    activeView === "categories"
                      ? "text-white bg-gray-800"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  <span className="ml-3">Categories</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView("contacts")}
                  className={`w-full flex items-center px-4 py-2 text-left rounded-lg transition-colors ${
                    activeView === "contacts"
                      ? "text-white bg-gray-800"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  <span className="ml-3">Contact Messages</span>
                </button>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {renderMainContent()}
          </motion.div>
        </main>
      </div>
    </div>
  );
};
