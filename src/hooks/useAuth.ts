import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import type { AuthResponse, LoginCredentials, User } from "../types";

// Query keys
export const authKeys = {
  all: ["auth"] as const,
  user: () => [...authKeys.all, "user"] as const,
  verify: () => [...authKeys.all, "verify"] as const,
};

// Hook for login mutation
export const useLogin = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      credentials: LoginCredentials
    ): Promise<AuthResponse> => {
      return api.auth.login(credentials);
    },
    onSuccess: (data) => {
      if (data.success) {
        // Invalidate and refetch user data
        queryClient.invalidateQueries({ queryKey: authKeys.user() });
        // Navigate to dashboard
        navigate("/admin/dashboard");
      }
    },
    onError: (error) => {
      console.error("Login failed:", error);
    },
  });
};

// Hook for logout mutation
export const useLogout = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      return api.auth.logout();
    },
    onSuccess: () => {
      // Clear all cached data
      queryClient.clear();
      // Navigate to login
      navigate("/admin/login");
    },
    onError: (error) => {
      console.error("Logout failed:", error);
      // Still navigate to login even if logout request fails
      queryClient.clear();
      navigate("/admin/login");
    },
  });
};

// Hook for getting current user
export const useUser = () => {
  return useQuery({
    queryKey: authKeys.user(),
    queryFn: async () => {
      const response = await api.auth.getMe();
      return response.data.user as User;
    },
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Hook for token verification
export const useVerifyToken = () => {
  return useQuery({
    queryKey: authKeys.verify(),
    queryFn: async () => {
      const response = await api.auth.verify();
      return response.data.user as User;
    },
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
