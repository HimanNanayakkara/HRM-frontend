import api from "./api";
import type { Task } from "../types/task";

interface TaskPageResponse {
  totalPages: number;
  totalElements: number;
  size: number;
  content: Task[];
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export async function getTasks(): Promise<Task[]> {
  const response = await api.get<TaskPageResponse>("/tasks");
  return response.data.content;
}

export async function getMyTasks(): Promise<Task[]> {
  const response = await api.get<TaskPageResponse>("/tasks/my");
  return response.data.content;
}