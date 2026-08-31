import api from "./api";
import type { Employee, EmployeeRequest } from "../types/employee";

interface EmployeePageResponse {
    totalPages: number;
    totalElements: number;
    size: number;
    content: Employee[];
    number: number;
    first: boolean;
    last: boolean;
    numberOfElements: number;
    empty: boolean;
}

interface EmployeeFormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    salary: number;
    hireDate: string;
    dateOfBirth: string;
    departmentId: number;
    jobId: number;
}
export async function getEmployees(): Promise<Employee[]> {
    const response = await api.get<EmployeePageResponse>("/employees");

    return response.data.content;
}

export async function createEmployee(
    employee: EmployeeRequest
): Promise<Employee> {

    const response = await api.post<Employee>(
        "/employees",
        employee
    );

    return response.data;
}
export async function deleteEmployee(id: number): Promise<void> {
    await api.delete(`/employees/${id}`);
}

export async function updateEmployee(
    id: number,
    data: EmployeeFormData
): Promise<Employee> {
    const response = await api.put<Employee>(`/employees/${id}`, data);
    return response.data;
}