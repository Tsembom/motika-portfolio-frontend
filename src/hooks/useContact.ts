import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  contactService,
  type ContactFormData,
} from "../services/contactService";

export const useContactSubmit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ContactFormData) => contactService.submit(data),
    onSuccess: () => {
      // Invalidate contact stats if you're tracking them
      queryClient.invalidateQueries({ queryKey: ["contact", "stats"] });
    },
  });
};

export const useContactValidate = () => {
  return useMutation({
    mutationFn: (data: ContactFormData) => contactService.validate(data),
  });
};
