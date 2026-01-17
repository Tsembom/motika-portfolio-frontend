import { useQuery } from "@tanstack/react-query";
import {
  projectService,
  type ProjectsParams,
} from "../services/projectService";

export const useProjects = (params?: ProjectsParams) => {
  return useQuery({
    queryKey: ["projects", params],
    queryFn: () => projectService.getAll(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useFeaturedProjects = () => {
  return useQuery({
    queryKey: ["projects", "featured"],
    queryFn: () => projectService.getFeatured(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useProject = (id: string) => {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: () => projectService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useProjectStats = () => {
  return useQuery({
    queryKey: ["projects", "stats"],
    queryFn: () => projectService.getStats(),
    staleTime: 15 * 60 * 1000, // 15 minutes
  });
};
