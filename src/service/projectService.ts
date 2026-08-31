import api from "./api";
import type { Project } from "../types/project";

interface ProjectPageResponse {
  totalPages: number;
  totalElements: number;
  size: number;
  content: Project[];
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export async function getProjects(): Promise<Project[]> {
  const response = await api.get<ProjectPageResponse>("/projects");
  return response.data.content;
}