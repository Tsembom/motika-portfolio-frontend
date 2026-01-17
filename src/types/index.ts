// Core data types for the portfolio system

export interface Project {
  _id: string;
  title: string;
  category: string;
  description: string;
  fullDescription?: string;
  coverImage: string; // Cloudinary URL
  images: string[]; // Array of Cloudinary URLs
  client?: string;
  year: string;
  services: string[];
  isPublished: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  sortOrder: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactSubmission {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  ipAddress?: string;
  userAgent?: string;
  submittedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
    expiresIn: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
}

export interface DashboardStats {
  overview: {
    projects: {
      total: number;
      published: number;
      draft: number;
    };
    categories: number;
    contacts: {
      total: number;
      new: number;
    };
  };
  recent: {
    projects: Project[];
    contacts: ContactSubmission[];
  };
}

export interface ProjectsResponse {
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
    status: string;
    category: string | null;
    search: string | null;
  };
}
