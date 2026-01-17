import { api } from "../utils/api";
import type { Category } from "../types";

export interface CategoryFormData {
  name: string;
  description?: string;
  sortOrder?: number;
}

export interface AdminCategoriesResponse {
  success: boolean;
  message: string;
  data: {
    categories: Category[];
    count: number;
  };
}

export const adminCategoryService = {
  getAll: async (): Promise<AdminCategoriesResponse> => {
    return api.admin.getCategories() as Promise<AdminCategoriesResponse>;
  },

  create: async (data: CategoryFormData) => {
    return api.admin.createCategory(data);
  },

  update: async (id: string, data: Partial<CategoryFormData>) => {
    return api.admin.updateCategory(id, data);
  },

  delete: async (id: string) => {
    return api.admin.deleteCategory(id);
  },
};
