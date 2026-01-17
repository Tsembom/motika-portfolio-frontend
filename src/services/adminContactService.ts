import { api } from "../utils/api";
import type { ContactSubmission } from "../types";

export interface AdminContactsParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}

export interface AdminContactsResponse {
  success: boolean;
  message: string;
  data: {
    contacts: ContactSubmission[];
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
      search: string | null;
    };
  };
}

export const adminContactService = {
  getAll: async (
    params?: AdminContactsParams
  ): Promise<AdminContactsResponse> => {
    return api.admin.getContacts(params) as Promise<AdminContactsResponse>;
  },

  updateStatus: async (id: string, status: string) => {
    return api.admin.updateContactStatus(id, status);
  },

  delete: async (id: string) => {
    return api.admin.deleteContact(id);
  },
};
