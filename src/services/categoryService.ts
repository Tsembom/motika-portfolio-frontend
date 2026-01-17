import { api } from "../utils/api";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  projectCount: number;
  sortOrder: number;
}

export interface CategoriesResponse {
  success: boolean;
  message: string;
  data: {
    categories: Category[];
    totalProjects: number;
  };
}

export const categoryService = {
  getAll: async (): Promise<CategoriesResponse> => {
    return api.categories.getAll() as Promise<CategoriesResponse>;
  },
};
