import type { LucideIcon } from "lucide-react";
import {
    LayoutDashboard,
    Users,
    Building2,
    Briefcase,
    FolderKanban,
    ListTodo,
    UserCog,
    Settings,
} from "lucide-react";

export type UserRole = "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";

export type MenuItem = {
    label: string;
    icon: LucideIcon;
    path: string;
    roles: UserRole[];
};

export const menuItems: MenuItem[] = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard",
        roles: ["ADMIN", "HR", "MANAGER", "EMPLOYEE"],
    },
    {
        label: "Employees",
        icon: Users,
        path: "/employees",
        roles: ["ADMIN", "HR"],
    },
    {
        label: "Departments",
        icon: Building2,
        path: "/departments",
        roles: ["ADMIN", "HR"],
    },
    {
        label: "Jobs",
        icon: Briefcase,
        path: "/jobs",
        roles: ["ADMIN", "HR"],
    },
    {
        label: "Projects",
        icon: FolderKanban,
        path: "/projects",
        roles: ["ADMIN", "MANAGER"],
    },
    {
        label: "Tasks",
        icon: ListTodo,
        path: "/tasks",
        roles: ["ADMIN", "MANAGER", "EMPLOYEE"],
    },
    {
        label: "Users",
        icon: UserCog,
        path: "/users",
        roles: ["ADMIN"],
    },
    
];

export const getMenuItemsByRole = (role: UserRole) => {
    return menuItems.filter((item) => item.roles.includes(role));
};1