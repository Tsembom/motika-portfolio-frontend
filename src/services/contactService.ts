import { api } from "../utils/api";

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    submittedAt: Date;
  };
}

export const contactService = {
  submit: async (data: ContactFormData): Promise<ContactSubmissionResponse> => {
    return api.post("/contact", data) as Promise<ContactSubmissionResponse>;
  },

  validate: async (data: ContactFormData) => {
    return api.post("/contact/validate", data);
  },

  getStats: async () => {
    return api.get("/contact/stats");
  },
};
