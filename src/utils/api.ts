// API utility functions using Axios
import axios from "axios";
import type { AxiosResponse } from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api";

// Create axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 300000, // 5 minutes for file uploads
  headers: {
    "Content-Type": "application/json",
  },
});

// Get auth token from localStorage
const getAuthToken = (): string | null => {
  return localStorage.getItem("admin_token");
};

// Set auth token in localStorage
const setAuthToken = (token: string): void => {
  localStorage.setItem("admin_token", token);
};

// Remove auth token from localStorage
const removeAuthToken = (): void => {
  localStorage.removeItem("admin_token");
};

// Request interceptor to add auth token and handle FormData
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Don't set Content-Type for FormData - let browser set it with boundary
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle auth errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeAuthToken();
      // Redirect to login if not already there
      if (window.location.pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  },
);

export const api = {
  get: async <T = unknown>(endpoint: string): Promise<T> => {
    const response: AxiosResponse<T> = await axiosInstance.get(endpoint);
    return response.data;
  },

  post: async <T = unknown>(endpoint: string, data?: unknown): Promise<T> => {
    const config: { headers?: Record<string, string> } = {};

    // Don't set Content-Type for FormData - let browser handle it
    if (!(data instanceof FormData)) {
      config.headers = { "Content-Type": "application/json" };
    }

    const response: AxiosResponse<T> = await axiosInstance.post(
      endpoint,
      data,
      config,
    );
    return response.data;
  },

  put: async <T = unknown>(endpoint: string, data?: unknown): Promise<T> => {
    const config: { headers?: Record<string, string> } = {};

    // Don't set Content-Type for FormData - let browser handle it
    if (!(data instanceof FormData)) {
      config.headers = { "Content-Type": "application/json" };
    }

    const response: AxiosResponse<T> = await axiosInstance.put(
      endpoint,
      data,
      config,
    );
    return response.data;
  },

  patch: async <T = unknown>(endpoint: string, data?: unknown): Promise<T> => {
    const config: { headers?: Record<string, string> } = {};

    // Don't set Content-Type for FormData - let browser handle it
    if (!(data instanceof FormData)) {
      config.headers = { "Content-Type": "application/json" };
    }

    const response: AxiosResponse<T> = await axiosInstance.patch(
      endpoint,
      data,
      config,
    );
    return response.data;
  },

  delete: async <T = unknown>(endpoint: string): Promise<T> => {
    const response: AxiosResponse<T> = await axiosInstance.delete(endpoint);
    return response.data;
  },

  // Projects API methods
  projects: {
    // Get all published projects with optional filtering
    getAll: async (params?: {
      page?: number;
      limit?: number;
      category?: string;
      search?: string;
    }) => {
      const queryParams = new URLSearchParams();
      if (params?.page) queryParams.append("page", params.page.toString());
      if (params?.limit) queryParams.append("limit", params.limit.toString());
      if (params?.category) queryParams.append("category", params.category);
      if (params?.search) queryParams.append("search", params.search);

      const endpoint = `/projects${
        queryParams.toString() ? `?${queryParams.toString()}` : ""
      }`;
      return api.get(endpoint);
    },

    // Get featured projects
    getFeatured: async () => {
      return api.get("/projects/featured");
    },

    // Get project by ID or slug
    getById: async (id: string) => {
      return api.get(`/projects/${id}`);
    },

    // Get project statistics
    getStats: async () => {
      return api.get("/projects/stats");
    },
  },

  // Categories API methods
  categories: {
    // Get all categories
    getAll: async () => {
      return api.get("/categories");
    },
  },

  // Admin API methods (require authentication)
  admin: {
    // Projects
    getProjects: async (params?: {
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

      const endpoint = `/admin/projects${
        queryParams.toString() ? `?${queryParams.toString()}` : ""
      }`;
      return api.get(endpoint);
    },

    createProject: async (data: FormData) => {
      return api.post("/admin/projects", data);
    },

    updateProject: async (id: string, data: FormData) => {
      return api.patch(`/admin/projects/${id}`, data);
    },

    deleteProject: async (id: string) => {
      return api.delete(`/admin/projects/${id}`);
    },

    // Contacts
    getContacts: async (params?: {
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

      const endpoint = `/admin/contacts${
        queryParams.toString() ? `?${queryParams.toString()}` : ""
      }`;
      return api.get(endpoint);
    },

    updateContactStatus: async (id: string, status: string) => {
      return api.patch(`/admin/contacts/${id}`, { status });
    },

    deleteContact: async (id: string) => {
      return api.delete(`/admin/contacts/${id}`);
    },

    // Dashboard
    getDashboardStats: async () => {
      return api.get("/admin/dashboard");
    },

    // Categories
    getCategories: async () => {
      return api.get("/admin/categories");
    },

    createCategory: async (data: {
      name: string;
      description?: string;
      sortOrder?: number;
    }) => {
      return api.post("/admin/categories", data);
    },

    updateCategory: async (
      id: string,
      data: { name?: string; description?: string; sortOrder?: number },
    ) => {
      return api.patch(`/admin/categories/${id}`, data);
    },

    deleteCategory: async (id: string) => {
      return api.delete(`/admin/categories/${id}`);
    },

    // Image upload
    uploadImage: async (file: File) => {
      const formData = new FormData();
      formData.append("image", file);
      return api.post("/admin/upload", formData);
    },
  },

  // Authentication specific methods
  auth: {
    login: async (credentials: { email: string; password: string }) => {
      try {
        const response = await axiosInstance.post("/auth/login", credentials);
        if (response.data.success && response.data.data.token) {
          setAuthToken(response.data.data.token);
        }
        return response.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.data?.message) {
          throw new Error(error.response.data.message);
        }
        throw new Error("Login failed");
      }
    },

    logout: async () => {
      try {
        await axiosInstance.post("/auth/logout");
      } catch {
        console.warn("Logout request failed");
      } finally {
        removeAuthToken();
      }
    },

    verify: async () => {
      const token = getAuthToken();
      if (!token) {
        throw new Error("No token found");
      }

      try {
        const response = await axiosInstance.post("/auth/verify", { token });
        return response.data;
      } catch {
        removeAuthToken();
        throw new Error("Token verification failed");
      }
    },

    getMe: async () => {
      try {
        const response = await axiosInstance.get("/auth/me");
        return response.data;
      } catch {
        removeAuthToken();
        throw new Error("Failed to get user info");
      }
    },
  },
};

export { getAuthToken, setAuthToken, removeAuthToken, axiosInstance };
