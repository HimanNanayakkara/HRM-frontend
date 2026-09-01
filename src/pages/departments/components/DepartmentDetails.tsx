import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Button } from "@mui/material";
import { Building2, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import type { Department } from "../../../types/department";
import type { Employee } from "../../../types/employee";
import { getDepartments } from "../../../service/departmentService";
import { getEmployees } from "../../../service/employeeService";

export default function DepartmentDetails() {
  const { departmentId } = useParams<{ departmentId: string }>();
  const navigate = useNavigate();

  const [department, setDepartment] = useState<Department | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        // Get all departments and find the one we need
        const departments = await getDepartments();
        const dept = departments.find(
          (d) => d.id === parseInt(departmentId || "0")
        );

        if (!dept) {
          setError("Department not found");
          return;
        }

        setDepartment(dept);

        // Get all employees and filter by department name
        const allEmployees = await getEmployees();
        const filtered = allEmployees.filter(
          (emp) => emp.departmentName === dept.name
        );
        setEmployees(filtered);
      } catch (e) {
        console.error("Failed to load data:", e);
        setError("Failed to load department details");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [departmentId]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error || !department) {
    return (
      <Box sx={{ p: 3 }}>
        <Button
          startIcon={<ArrowLeft size={18} />}
          onClick={() => navigate("/departments")}
          sx={{ mb: 2, color: "#197BBD" }}
        >
          Back to Departments
        </Button>
        <Typography sx={{ color: "#D32F2F" }}>{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Back Button */}
      <Button
        startIcon={<ArrowLeft size={18} />}
        onClick={() => navigate("/departments")}
        sx={{
          color: "#197BBD",
          textTransform: "none",
          fontWeight: 600,
          width: "fit-content",
        }}
      >
        Back to Departments
      </Button>

      {/* Department Header */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(25, 123, 189, 0.1)",
            color: "#197BBD",
          }}
        >
          <Building2 size={28} />
        </Box>
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: "#204B57" }}
        >
          {department.name}
        </Typography>
      </Box>

      {/* Department Info Card */}
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: "0 8px 25px rgba(32, 75, 87, 0.08)",
          border: "1px solid rgba(32, 75, 87, 0.06)",
          backgroundColor: "#F8FAFC",
        }}
      >
        <CardContent>
          <Box sx={{ display: "flex", gap: 4 }}>
            <Box>
              <Typography variant="body2" sx={{ color: "#6B7C85", mb: 0.5 }}>
                Department ID
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                #{department.id}
              </Typography>
            </Box>

            <Box>
              <Typography variant="body2" sx={{ color: "#6B7C85", mb: 0.5 }}>
                Number of Employees
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {employees.length}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Employees Section */}
      <Box>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Employees in {department.name}
        </Typography>

        <TableContainer
          sx={{
            borderRadius: 3,
            border: "1px solid rgba(32, 75, 87, 0.08)",
            boxShadow: "0 8px 25px rgba(32, 75, 87, 0.08)",
            overflow: "hidden",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F8FAFC" }}>
                <TableCell sx={{ fontWeight: 600, color: "#6B7C85", fontSize: "0.75rem" }}>
                  First Name
                </TableCell>
                <TableCell sx={{ fontWeight: 600, color: "#6B7C85", fontSize: "0.75rem" }}>
                  Last Name
                </TableCell>
                <TableCell sx={{ fontWeight: 600, color: "#6B7C85", fontSize: "0.75rem" }}>
                  Email
                </TableCell>
                <TableCell sx={{ fontWeight: 600, color: "#6B7C85", fontSize: "0.75rem" }}>
                  Job Title
                </TableCell>
                <TableCell sx={{ fontWeight: 600, color: "#6B7C85", fontSize: "0.75rem" }}>
                  Phone
                </TableCell>
                <TableCell sx={{ fontWeight: 600, color: "#6B7C85", fontSize: "0.75rem" }}>
                  Hire Date
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {employees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} sx={{ textAlign: "center", py: 4 }}>
                    <Typography sx={{ color: "#6B7C85", fontSize: "0.9rem" }}>
                      No employees in this department
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                employees.map((emp) => (
                  <TableRow
                    key={emp.id}
                    sx={{
                      "&:hover": { backgroundColor: "#F8FAFC" },
                      borderBottom: "1px solid rgba(32, 75, 87, 0.06)",
                    }}
                  >
                    <TableCell sx={{ fontSize: "0.85rem", color: "#204B57" }}>
                      {emp.firstName}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.85rem", color: "#204B57" }}>
                      {emp.lastName}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.85rem", color: "#6B7C85" }}>
                      {emp.email}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.85rem", color: "#204B57" }}>
                      {emp.jobTitle}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.85rem", color: "#6B7C85" }}>
                      {emp.phone}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.85rem", color: "#6B7C85" }}>
                      {emp.hireDate}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}