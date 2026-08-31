export interface Employee {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    salary: number;
    hireDate: string;
    dateOfBirth: string;
    departmentName: string;
    jobTitle: string;
}
export interface EmployeeRequest {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    salary?: number;
    hireDate: string;
    dateOfBirth: string;
    departmentId: number;
    jobId: number;
}