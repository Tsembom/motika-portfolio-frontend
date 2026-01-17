import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  adminContactService,
  type AdminContactsParams,
} from "../services/adminContactService";

export const useAdminContacts = (params?: AdminContactsParams) => {
  return useQuery({
    queryKey: ["admin", "contacts", params],
    queryFn: () => adminContactService.getAll(params),
    staleTime: 2 * 60 * 1000, // 2 minutes - contacts change frequently
  });
};

export const useUpdateContactStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      adminContactService.updateStatus(id, status),
    onSuccess: () => {
      // Invalidate contacts queries to refetch data
      queryClient.invalidateQueries({ queryKey: ["admin", "contacts"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
};

export const useDeleteContact = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminContactService.delete(id),
    onSuccess: () => {
      // Invalidate contacts queries to refetch data
      queryClient.invalidateQueries({ queryKey: ["admin", "contacts"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
};
