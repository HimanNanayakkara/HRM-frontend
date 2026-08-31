import api from "./api";

export interface LoginRequest {
    username: string;
    password: string;
}
export interface AuthResponse {
    token: string;
}
export type UserRole = "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";

export interface MeResponse {
    username: string;
    role: UserRole;
}
export interface MeResponse {
    username: string;
    role: UserRole;
}

export async function login(credentials:LoginRequest) :Promise<AuthResponse>{
    const response = await api.post<AuthResponse>(
        "/auth/login",
        credentials
    );
    
    return await response.data;
    
}
export async function getMe(): Promise<MeResponse> {
    const response = await api.get<MeResponse>("auth/me");
    return response.data;
}