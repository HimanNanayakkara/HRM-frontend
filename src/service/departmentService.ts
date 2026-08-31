import api from "./api";
import type { Department } from "../types/department";

interface DepartmentPageResponse {
    totalPages: number;
    totalElements: number;
    size: number;
    content: Department[];
    number: number;
    first: boolean;
    last: boolean;
    numberOfElements: number;
    empty: boolean;
}

export async function getDepartments(): Promise<Department[]> {
    const response = await api.get<DepartmentPageResponse>(
        "/departments"
    );

    return response.data.content;
}

export async function createDepartment(name: string): Promise<Department> {
  const response = await api.post<Department>("/departments", { name });
  return response.data;
}
 
export async function updateDepartment(
  id: number,
  name: string
): Promise<Department> {
  const response = await api.put<Department>(`/departments/${id}`, { name });
  return response.data;
}
 
export async function deleteDepartment(id: number): Promise<void> {
  await api.delete(`/departments/${id}`);
}