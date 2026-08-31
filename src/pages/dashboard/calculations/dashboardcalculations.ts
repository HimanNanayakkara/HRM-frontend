import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
dayjs.extend(isBetween);
/**
 * Date Range Helpers
 */

export const getThisMonth = () => {
  return {
    start: dayjs().startOf("month"),
    end: dayjs().endOf("month"),
  };
};

export const getLastMonth = () => {
  return {
    start: dayjs().subtract(1, "month").startOf("month"),
    end: dayjs().subtract(1, "month").endOf("month"),
  };
};

export const getLast30Days = () => {
  return {
    start: dayjs().subtract(30, "days"),
    end: dayjs(),
  };
};

export const getLast6Months = () => {
  return {
    start: dayjs().subtract(6, "months").startOf("month"),
    end: dayjs().endOf("month"),
  };
};

/**
 * Date Check Functions
 */

export const isOverdue = (dueDate: string | Date): boolean => {
  return dayjs(dueDate).isBefore(dayjs(), "day");
};

export const isThisMonth = (date: string | Date): boolean => {
  const { start, end } = getThisMonth();
  return dayjs(date).isBetween(start, end, null, "[]");
};

export const isLastMonth = (date: string | Date): boolean => {
  const { start, end } = getLastMonth();
  return dayjs(date).isBetween(start, end, null, "[]");
};

export const isLast30Days = (date: string | Date): boolean => {
  const { start, end } = getLast30Days();
  return dayjs(date).isBetween(start, end, null, "[]");
};

export const isLast6Months = (date: string | Date): boolean => {
  const { start, end } = getLast6Months();
  return dayjs(date).isBetween(start, end, null, "[]");
};

/**
 * Grouping Functions
 */

/**
 * Group employees by department
 * Returns: { departmentName: [employees], ... }
 */
export const groupByDepartment = (
  employees: any[]
): Record<string, any[]> => {
  return employees.reduce((acc, emp) => {
    const dept = emp.departmentName || "Unassigned";
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(emp);
    return acc;
  }, {} as Record<string, any[]>);
};

/**
 * Group employees by hire month (last 6 months)
 * Returns: { "Jan": count, "Feb": count, ... }
 */
export const groupByHireMonth = (employees: any[]): Record<string, number> => {
  const { start } = getLast6Months();
  const months: Record<string, number> = {};

  // Initialize last 6 months
  for (let i = 5; i >= 0; i--) {
    const month = dayjs().subtract(i, "months");
    const key = month.format("MMM"); // "Jan", "Feb", etc.
    months[key] = 0;
  }

  // Count hires per month
  employees.forEach((emp) => {
    if (isLast6Months(emp.hireDate)) {
      const month = dayjs(emp.hireDate).format("MMM");
      months[month]++;
    }
  });

  return months;
};

/**
 * Group tasks by status
 * Returns: { TODO: count, IN_PROGRESS: count, DONE: count }
 */
export const groupByTaskStatus = (tasks: any[]): Record<string, number> => {
  const statuses = { TODO: 0, IN_PROGRESS: 0, DONE: 0 };

  tasks.forEach((task) => {
    if (statuses.hasOwnProperty(task.status)) {
      statuses[task.status as keyof typeof statuses]++;
    }
  });

  return statuses;
};

/**
 * Group tasks by week (last 30 days)
 * Returns: { "Week 1": tasks[], "Week 2": tasks[], ... }
 */
export const groupTasksByWeek = (tasks: any[]): Record<string, any[]> => {
  const weeks: Record<string, any[]> = {
    "Week 1": [],
    "Week 2": [],
    "Week 3": [],
    "Week 4": [],
  };

  const { start } = getLast30Days();

  tasks.forEach((task) => {
    if (!task.createdAt) return;

    const taskDate = dayjs(task.createdAt);
    if (taskDate.isBefore(start)) return;

    const daysFromStart = taskDate.diff(start, "days");
    const weekNum = Math.floor(daysFromStart / 7) + 1;
    const weekKey = `Week ${Math.min(weekNum, 4)}`; // Cap at Week 4

    if (weeks[weekKey]) {
      weeks[weekKey].push(task);
    }
  });

  return weeks;
};

/**
 * Group projects by status
 * Returns: { PLANNED: count, ACTIVE: count, COMPLETED: count, CANCELLED: count }
 */
export const groupByProjectStatus = (
  projects: any[]
): Record<string, number> => {
  const statuses = { PLANNED: 0, ACTIVE: 0, COMPLETED: 0, CANCELLED: 0 };

  projects.forEach((project) => {
    if (statuses.hasOwnProperty(project.projectStatus)) {
      statuses[project.projectStatus as keyof typeof statuses]++;
    }
  });

  return statuses;
};

/**
 * Filtering Functions
 */

/**
 * Get tasks with specific status
 */
export const getTasksByStatus = (tasks: any[], status: string): any[] => {
  return tasks.filter((task) => task.status === status);
};

/**
 * Get open/incomplete tasks (not DONE)
 */
export const getOpenTasks = (tasks: any[]): any[] => {
  return tasks.filter((task) => task.status !== "DONE");
};

/**
 * Get overdue tasks
 */
export const getOverdueTasks = (tasks: any[]): any[] => {
  return tasks.filter(
    (task) => task.status !== "DONE" && isOverdue(task.dueDate)
  );
};

/**
 * Get tasks completed this month
 */
export const getTasksCompletedThisMonth = (tasks: any[]): any[] => {
  return tasks.filter(
    (task) => task.status === "DONE" && isThisMonth(task.createdAt)
  );
};

/**
 * Get active projects
 */
export const getActiveProjects = (projects: any[]): any[] => {
  return projects.filter((project) => project.projectStatus === "ACTIVE");
};

/**
 * Get new hires this month
 */
export const getNewHiresThisMonth = (employees: any[]): any[] => {
  return employees.filter((emp) => isThisMonth(emp.hireDate));
};

/**
 * Get new hires last month
 */
export const getNewHiresLastMonth = (employees: any[]): any[] => {
  return employees.filter((emp) => isLastMonth(emp.hireDate));
};

/**
 * Calculation Functions
 */

/**
 * Calculate completion rate as percentage
 */
export const calculateCompletionRate = (
  completed: number,
  total: number
): number => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

/**
 * Calculate trend (value change between two months)
 * Returns: { value: number, isPositive: boolean, label: string }
 */
export const calculateTrend = (
  thisMonth: number,
  lastMonth: number
): { value: number; isPositive: boolean; label: string } => {
  const diff = thisMonth - lastMonth;
  return {
    value: Math.abs(diff),
    isPositive: diff >= 0,
    label: diff >= 0 ? "vs last month" : "vs last month",
  };
};

/**
 * Count items by status
 */
export const countByStatus = (items: any[], status: string): number => {
  return items.filter((item) => item.status === status).length;
};

/**
 * Get month abbreviation from index (0-11)
 */
export const getMonthAbbr = (monthIndex: number): string => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months[monthIndex] || "Jan";
};

/**
 * Calculate weekly completion rate for last 30 days
 * Returns: { "Week 1": 65, "Week 2": 72, ... }
 */
export const getWeeklyCompletionRate = (tasks: any[]): Record<string, number> => {
  const groupedByWeek = groupTasksByWeek(tasks);
  const completionRates: Record<string, number> = {};

  Object.entries(groupedByWeek).forEach(([week, weekTasks]) => {
    const completed = weekTasks.filter((t) => t.status === "DONE").length;
    const total = weekTasks.length;
    completionRates[week] = calculateCompletionRate(completed, total);
  });

  return completionRates;
};

/**
 * Helper: Format large numbers with K, M suffix
 * 1245 → "1.2K", 1000000 → "1M"
 */
export const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
};