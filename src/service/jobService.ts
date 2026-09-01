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

export async function createJob(title: string): Promise<Job> {
  const response = await api.post<Job>("/jobs", { title });
  return response.data;
}
 
export async function updateJob(id: number, title: string): Promise<Job> {
  const response = await api.put<Job>(`/jobs/${id}`, { title });
  return response.data;
}
 
export async function deleteJob(id: number): Promise<void> {
  await api.delete(`/jobs/${id}`);
}