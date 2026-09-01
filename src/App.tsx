import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/login/Login";
import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Employees from "./pages/employees/Employees";
import Departments from "./pages/departments/Departments";
import Tasks from "./pages/tasks/Tasks";
import Projects from "./pages/projects/Projects";
import Users from "./pages/users/Users";
import Jobs from "./pages/jobs/Jobs";
import { ProtectedRoute } from "./ProtectedRoute";
import DepartmentDetails from "./pages/departments/components/DepartmentDetails";

function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
                <Route path="/dashboard" element={<Dashboard/>} />
                <Route path="/employees" element={<ProtectedRoute requiredRoles={["ADMIN", "HR"]}><Employees /></ProtectedRoute>} />
                <Route path="/departments" element={<ProtectedRoute requiredRoles={["ADMIN", "HR"]}><Departments /></ProtectedRoute>} />
                <Route path="/departments/:departmentId" element={<ProtectedRoute requiredRoles={["ADMIN", "HR"]}><DepartmentDetails /></ProtectedRoute>} />
                <Route path="/tasks" element={<ProtectedRoute requiredRoles={["ADMIN", "HR", "MANAGER"]}><Tasks /></ProtectedRoute>} />
                <Route path="/projects" element={<ProtectedRoute requiredRoles={["ADMIN", "MANAGER"]}><Projects /></ProtectedRoute>} />
                <Route path="/jobs" element={<ProtectedRoute requiredRoles={["ADMIN", "HR"]}><Jobs /></ProtectedRoute>} />
                <Route path="/users" element={<ProtectedRoute requiredRoles={["ADMIN"]}><Users /></ProtectedRoute>} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard"/>}/>
        </Routes>
    );
}

export default App;