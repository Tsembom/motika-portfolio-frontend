import { api } from "../utils/api";
import type { Project } from "../types";

export interface ProjectsParams {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
}

export interface ProjectsResponse {
  success: boolean;
  message: string;
  data: {
    projects: Project[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalCount: number;
      limit: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
    };
    filters: {
      category: string | null;
      search: string | null;
    };
  };
}

export interface FeaturedProjectsResponse {
  success: boolean;
  message: string;
  data: {
    projects: Project[];
    count: number;
  };
}

export interface ProjectDetailResponse {
  success: boolean;
  message: string;
  data: {
    project: Project;
    relatedProjects: Project[];
  };
}

export const projectService = {
  getAll: async (params?: ProjectsParams): Promise<ProjectsResponse> => {
    return api.projects.getAll(params) as Promise<ProjectsResponse>;
  },

  getFeatured: async (): Promise<FeaturedProjectsResponse> => {
    return api.projects.getFeatured() as Promise<FeaturedProjectsResponse>;
  },

  getById: async (id: string): Promise<ProjectDetailResponse> => {
    return api.projects.getById(id) as Promise<ProjectDetailResponse>;
  },

  getStats: async () => {
    return api.projects.getStats();
  },
};
