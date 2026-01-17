import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../utils/api";
import type {
  Project,
  ApiResponse,
  DashboardStats,
  ProjectsResponse,
} from "../types";

// Query keys
export const adminKeys = {
  all: ["admin"] as const,
  projects: () => [...adminKeys.all, "projects"] as const,
  project: (id: string) => [...adminKeys.projects(), id] as const,
  dashboard: () => [...adminKeys.all, "dashboard"] as const,
  contacts: () => [...adminKeys.all, "contacts"] as const,
  categories: () => [...adminKeys.all, "categories"] as const,
};

// Dashboard statistics hook
export const useDashboardStats = () => {
  return useQuery({
    queryKey: adminKeys.dashboard(),
    queryFn: async (): Promise<ApiResponse<DashboardStats>> => {
      return api.get("/admin/dashboard");
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Projects hooks
export const useAdminProjects = (params?: {
  page?: number;
  limit?: number;
  status?: string;
  category?: string;
  search?: string;
}) => {
  const queryParams = new URLSearchParams();
  if (params?.page) queryParams.append("page", params.page.toString());
  if (params?.limit) queryParams.append("limit", params.limit.toString());
  if (params?.status) queryParams.append("status", params.status);
  if (params?.category) queryParams.append("category", params.category);
  if (params?.search) queryParams.append("search", params.search);

  return useQuery({
    queryKey: [...adminKeys.projects(), params],
    queryFn: async (): Promise<ApiResponse<ProjectsResponse>> => {
      const endpoint = `/admin/projects${
        queryParams.toString() ? `?${queryParams.toString()}` : ""
      }`;
      return api.get(endpoint);
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};

// Create project hook
export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      projectData: FormData;
    }): Promise<ApiResponse<{ project: Project }>> => {
      return api.post("/admin/projects", data.projectData);
    },
    onSuccess: () => {
      // Invalidate projects and dashboard queries
      queryClient.invalidateQueries({ queryKey: adminKeys.projects() });
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
};

// Update project hook
export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      projectData: FormData;
    }): Promise<ApiResponse<{ project: Project }>> => {
      return api.patch(`/admin/projects/${data.id}`, data.projectData);
    },
    onSuccess: (_, variables) => {
      // Invalidate specific project and projects list
      queryClient.invalidateQueries({
        queryKey: adminKeys.project(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: adminKeys.projects() });
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
};

// Delete project hook
export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<ApiResponse> => {
      return api.delete(`/admin/projects/${id}`);
    },
    onSuccess: () => {
      // Invalidate projects and dashboard queries
      queryClient.invalidateQueries({ queryKey: adminKeys.projects() });
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
};

// Upload image hook
export const useUploadImage = () => {
  return useMutation({
    mutationFn: async (
      file: File
    ): Promise<ApiResponse<{ url: string; publicId: string }>> => {
      const formData = new FormData();
      formData.append("image", file);
      return api.post("/admin/upload", formData);
    },
  });
};

// Categories hooks
export const useAdminCategories = () => {
  return useQuery({
    queryKey: adminKeys.categories(),
    queryFn: async (): Promise<ApiResponse> => {
      return api.get("/admin/categories");
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

// Contact submissions hooks
export const useContactSubmissions = (params?: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}) => {
  const queryParams = new URLSearchParams();
  if (params?.page) queryParams.append("page", params.page.toString());
  if (params?.limit) queryParams.append("limit", params.limit.toString());
  if (params?.status) queryParams.append("status", params.status);
  if (params?.search) queryParams.append("search", params.search);

  return useQuery({
    queryKey: [...adminKeys.contacts(), params],
    queryFn: async (): Promise<ApiResponse> => {
      const endpoint = `/admin/contacts${
        queryParams.toString() ? `?${queryParams.toString()}` : ""
      }`;
      return api.get(endpoint);
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};

// Update contact submission status
export const useUpdateContactStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      status: string;
    }): Promise<ApiResponse> => {
      return api.patch(`/admin/contacts/${data.id}`, { status: data.status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.contacts() });
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
};

// Delete contact submission
export const useDeleteContact = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<ApiResponse> => {
      return api.delete(`/admin/contacts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.contacts() });
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
};
