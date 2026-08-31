import { useState, useEffect } from "react";
import type { UserRole } from "../../../service/authService";
import { getEmployees } from "../../../service/employeeService";
import { getProjects } from "../../../service/projectService";
import { getTasks } from "../../../service/taskService";
import { getDepartments } from "../../../service//departmentService";
import * as calc from "../calculations/dashboardcalculations";

/**
 * Dashboard counter card data structure
 */
export interface CounterCard {
  id: string;
  label: string;
  value: number;
  trend?: {
    value: number;
    isPositive: boolean;
    label: string;
  };
  icon: string; // Icon name from lucide-react
  color: "primary" | "success" | "warning" | "error";
  clickAction?: string; // Path to navigate on click
}

/**
 * Chart data structure
 */
export interface ChartData {
  id: string;
  title: string;
  type: "pie" | "bar" | "line" | "doughnut";
  data: any; // Raw chart data (depends on chart type)
  clickAction?: string;
}

/**
 * Dashboard data structure
 */
export interface DashboardData {
  counters: CounterCard[];
  charts: ChartData[];
}

/**
 * Hook: Fetch dashboard data based on user role
 * Fetches from real endpoints and calculates metrics on frontend
 */
export const useDashboardData = (role: UserRole | null) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!role) {
      setLoading(false);
      return;
    }

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        if (role === "ADMIN") {
          const dashboardData = await fetchAdminDashboard();
          setData(dashboardData);
        } else {
          // TODO: Add HR, MANAGER, EMPLOYEE dashboard fetching
          console.warn(`Dashboard for ${role} not yet implemented`);
          setLoading(false);
        }
      } catch (err: any) {
        console.error("Failed to fetch dashboard data:", err);
        setError(err.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [role]);

  return { data, loading, error };
};

/**
 * Fetch ADMIN dashboard data
 * Makes parallel API calls, calculates all metrics
 */
const fetchAdminDashboard = async (): Promise<DashboardData> => {
  try {
    // Parallel fetch all data using services
    const [employees, projects, tasks, departments] = await Promise.all([
      getEmployees(),
      getProjects(),
      getTasks(),
      getDepartments(),
    ]);

    // Calculate metrics
    const totalEmployees = employees.length;
    const activeProjects = calc.getActiveProjects(projects).length;
    const openTasks = calc.getOpenTasks(tasks).length;
    const totalDepartments = departments.length;
    const overdueTasks = calc.getOverdueTasks(tasks).length;

    // Calculate trends
    const newHiresThisMonth = calc.getNewHiresThisMonth(employees).length;
    const newHiresLastMonth = calc.getNewHiresLastMonth(employees).length;
    const employeeTrend = calc.calculateTrend(newHiresThisMonth, newHiresLastMonth);

    // Build counters
    const counters: CounterCard[] = [
      {
        id: "total-employees",
        label: "Total Employees",
        value: totalEmployees,
        trend: {
          value: employeeTrend.value,
          isPositive: employeeTrend.isPositive,
          label: "New this month",
        },
        icon: "Users",
        color: "primary",
        clickAction: "/employees",
      },
      {
        id: "active-projects",
        label: "Active Projects",
        value: activeProjects,
        icon: "FolderOpen",
        color: "primary",
        clickAction: "/projects",
      },
      {
        id: "open-tasks",
        label: "Open Tasks",
        value: openTasks,
        trend: {
          value: overdueTasks,
          isPositive: false,
          label: "Overdue",
        },
        icon: "CheckSquare",
        color: "warning",
        clickAction: "/tasks",
      },
      {
        id: "departments",
        label: "Departments",
        value: totalDepartments,
        icon: "Building2",
        color: "primary",
        clickAction: "/departments",
      },
      {
        id: "overdue-tasks",
        label: "Overdue Tasks",
        value: overdueTasks,
        icon: "AlertCircle",
        color: "error",
        clickAction: "/tasks",
      },
    ];

    // Build charts
    const employeesByDept = calc.groupByDepartment(employees);
    const deptLabels = Object.keys(employeesByDept);
    const deptCounts = Object.values(employeesByDept).map((emps) => emps.length);
    const colors = ["#197BBD", "#125E8A", "#204B57", "#16A34A", "#F59E0B", "#DC2626"];

    const hiringTrendData = calc.groupByHireMonth(employees);
    const hiringLabels = Object.keys(hiringTrendData);
    const hiringValues = Object.values(hiringTrendData);

    const weeklyCompletion = calc.getWeeklyCompletionRate(tasks);
    const weekLabels = Object.keys(weeklyCompletion);
    const weekValues = Object.values(weeklyCompletion);

    const projectStatusData = calc.groupByProjectStatus(projects);
    const projectLabels = Object.keys(projectStatusData);
    const projectCounts = Object.values(projectStatusData);

    const charts: ChartData[] = [
      {
        id: "employees-by-dept",
        title: "Employee Distribution by Department",
        type: "pie",
        data: {
          labels: deptLabels,
          datasets: [
            {
              label: "Employees",
              data: deptCounts,
              backgroundColor: colors.slice(0, deptLabels.length),
            },
          ],
        },
      },
      {
        id: "hiring-trend",
        title: "Hiring Trend (Last 6 Months)",
        type: "line",
        data: {
          labels: hiringLabels,
          datasets: [
            {
              label: "New Hires",
              data: hiringValues,
              borderColor: "#197BBD",
              backgroundColor: "rgba(25, 123, 189, 0.1)",
              tension: 0.4,
            },
          ],
        },
      },
      {
        id: "task-completion",
        title: "Task Completion Rate (Last 30 Days)",
        type: "bar",
        data: {
          labels: weekLabels,
          datasets: [
            {
              label: "Completion %",
              data: weekValues,
              backgroundColor: "#16A34A",
            },
          ],
        },
      },
      {
        id: "project-status",
        title: "Project Status Overview",
        type: "doughnut",
        data: {
          labels: projectLabels,
          datasets: [
            {
              label: "Projects",
              data: projectCounts,
              backgroundColor: ["#F59E0B", "#197BBD", "#16A34A", "#DC2626"],
            },
          ],
        },
      },
    ];

    return { counters, charts };
  } catch (error) {
    console.error("Error fetching admin dashboard data:", error);
    throw error;
  }
};