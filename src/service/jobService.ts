import api from "./api";
import type { Job } from "../types/job";

interface JobPageResponse {
  totalPages: number;
  totalElements: number;
  size: number;
  content: Job[];
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export async function getJobs(): Promise<Job[]> {
  const response = await api.get<JobPageResponse>("/jobs");
  return response.data.content;
}