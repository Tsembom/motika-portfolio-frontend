import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import type { Project } from "../../types";

interface ProjectManagerProps {
  projects?: Project[];
  isLoading?: boolean;
  onCreateProject?: () => void;
  onEditProject?: (project: Project) => void;
  onDeleteProject?: (projectId: string) => void;
  onTogglePublished?: (projectId: string, isPublished: boolean) => void;
}

export const ProjectManager: React.FC<ProjectManagerProps> = ({
  projects = [],
  isLoading = false,
  onCreateProject,
  onEditProject,
  onDeleteProject,
  onTogglePublished,
}) => {
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");

  const filteredProjects = projects.filter((project) => {
    if (filter === "published") return project.isPublished;
    if (filter === "draft") return !project.isPublished;
    return true;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-light text-white">Project Management</h2>
        <Button
          onClick={onCreateProject}
          className="bg-yellow-600 hover:bg-yellow-700"
        >
          Create New Project
        </Button>
      </div>

      {/* Filters */}
      <div className="flex space-x-4">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            filter === "all"
              ? "bg-yellow-600 text-black"
              : "bg-gray-800 text-gray-300 hover:text-white"
          }`}
        >
          All ({projects.length})
        </button>
        <button
          onClick={() => setFilter("published")}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            filter === "published"
              ? "bg-yellow-600 text-black"
              : "bg-gray-800 text-gray-300 hover:text-white"
          }`}
        >
          Published ({projects.filter((p) => p.isPublished).length})
        </button>
        <button
          onClick={() => setFilter("draft")}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            filter === "draft"
              ? "bg-yellow-600 text-black"
              : "bg-gray-800 text-gray-300 hover:text-white"
          }`}
        >
          Drafts ({projects.filter((p) => !p.isPublished).length})
        </button>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {filteredProjects.length === 0 ? (
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-8 text-center">
            <p className="text-gray-400">
              {filter === "all"
                ? "No projects found. Create your first project to get started."
                : `No ${filter} projects found.`}
            </p>
          </div>
        ) : (
          filteredProjects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-900 rounded-lg border border-gray-800 p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Project Image */}
                  <div className="w-16 h-16 bg-gray-800 rounded-lg overflow-hidden">
                    {project.coverImage ? (
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-500">
                        <span className="text-xs">No Image</span>
                      </div>
                    )}
                  </div>

                  {/* Project Info */}
                  <div>
                    <h3 className="text-white font-medium">{project.title}</h3>
                    <p className="text-gray-400 text-sm">{project.category}</p>
                    <p className="text-gray-500 text-xs mt-1">
                      Created:{" "}
                      {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-3">
                  {/* Status Toggle */}
                  <button
                    onClick={() =>
                      onTogglePublished?.(project._id, !project.isPublished)
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      project.isPublished
                        ? "bg-green-900 text-green-300 hover:bg-green-800"
                        : "bg-yellow-900 text-yellow-300 hover:bg-yellow-800"
                    }`}
                  >
                    {project.isPublished ? "Published" : "Draft"}
                  </button>

                  {/* Edit Button */}
                  <Button
                    onClick={() => onEditProject?.(project)}
                    variant="outline"
                    size="sm"
                  >
                    Edit
                  </Button>

                  {/* Delete Button */}
                  <Button
                    onClick={() => onDeleteProject?.(project._id)}
                    variant="outline"
                    size="sm"
                    className="text-red-400 border-red-400 hover:bg-red-900 hover:border-red-400"
                  >
                    Delete
                  </Button>
                </div>
              </div>

              {/* Project Description */}
              {project.description && (
                <p className="text-gray-400 text-sm mt-4 line-clamp-2">
                  {project.description}
                </p>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
