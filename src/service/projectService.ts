import api from "./api";
import type { Project, ProjectRequest, ProjectSearchParams } from "../types/project";
import type { Employee } from "../types/employee";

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

export async function getProjects(
    page = 0,
    size = 5
): Promise<Project[]> {
    const response = await api.get<ProjectPageResponse>(
        "/projects",
        {
            params: {
                page,
                size,
            },
        }
    );

    return response.data.content;
}
export async function getProjectById(
    id: number
): Promise<Project> {
    const response = await api.get<Project>(
        `/projects/${id}`
    );

    return response.data;
}
export async function createProject(
    project: ProjectRequest
): Promise<Project> {
    const response = await api.post<Project>(
        "/projects",
        project
    );

    return response.data;
}
export async function updateProject(
    id: number,
    project: ProjectRequest
): Promise<Project> {
    const response = await api.put<Project>(
        `/projects/${id}`,
        project
    );

    return response.data;
}

export async function deleteProject(
    id: number
): Promise<void> {
    await api.delete(`/projects/${id}`);
}

export async function searchProjects(
    params: ProjectSearchParams
): Promise<ProjectPageResponse> {
    const response = await api.get<ProjectPageResponse>(
        "/projects/search",
        {
            params: {
                ...params,
                page: params.page ?? 0,
                size: params.size ?? 5,
            },
        }
    );

    return response.data;
}


export async function assignEmployeeToProject(
    projectId: number,
    employeeId: number
): Promise<Project> {
    const response = await api.post<Project>(
        `/projects/${projectId}/employees/${employeeId}`
    );

    return response.data;
}

export async function removeEmployeeFromProject(
    projectId: number,
    employeeId: number
): Promise<Project> {
    const response = await api.delete<Project>(
        `/projects/${projectId}/employees/${employeeId}`
    );

    return response.data;
}

export async function getProjectEmployees(
    projectId: number
): Promise<Employee[]> {

    const response = await api.get<Employee[]>(
        `/projects/${projectId}/employees`
    );

    return response.data;
}