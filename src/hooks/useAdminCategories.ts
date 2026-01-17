import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  adminCategoryService,
  type CategoryFormData,
} from "../services/adminCategoryService";

export const useAdminCategories = () => {
  return useQuery({
    queryKey: ["admin", "categories"],
    queryFn: () => adminCategoryService.getAll(),
    staleTime: 10 * 60 * 1000, // 10 minutes - categories don't change often
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CategoryFormData) => adminCategoryService.create(data),
    onSuccess: () => {
      // Invalidate categories queries to refetch data
      queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] }); // Public categories
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CategoryFormData>;
    }) => adminCategoryService.update(id, data),
    onSuccess: () => {
      // Invalidate categories queries to refetch data
      queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] }); // Public categories
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminCategoryService.delete(id),
    onSuccess: () => {
      // Invalidate categories queries to refetch data
      queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] }); // Public categories
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
};
