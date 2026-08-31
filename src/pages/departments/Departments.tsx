import {
    Box,
    Button,
    Card,
    CardContent,
    IconButton,
    Menu,
    MenuItem,
    TextField,
    Typography,
    Divider,
    InputAdornment,
} from "@mui/material";
import { Building2, Plus, Search, MoreHorizontal, Eye, Pen, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import type { Department } from "../../types/department";
import type { Employee } from "../../types/employee";
import { getDepartments,deleteDepartment } from "../../service/departmentService";
import { getEmployees } from "../../service/employeeService";
import CreateDepartmentModal from "./components/CreateDepartmentModal";
import EditDepartmentModal from "./components/EditDepartmentModal";
import DeleteDepartmentDialog from "./components/DeleteDepartmentDialog";


export default function Departments() {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

    // Modal states
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [departmentToEdit, setDepartmentToEdit] = useState<Department | null>(null);
    const [departmentToDelete, setDepartmentToDelete] = useState<Department | null>(null);
    const [deleting, setDeleting] = useState(false);

    // Load departments and employees
    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                setError("");

                const [deptData, empData] = await Promise.all([
                    getDepartments(),
                    getEmployees(),
                ]);

                setDepartments(deptData);
                setEmployees(empData);
            } catch (e) {
                console.error("Failed to load data:", e);
                setError("Failed to load departments.");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    // Calculate metrics
    const getDepartmentWithMostEmployees = () => {
        if (departments.length === 0) return null;

        const deptCounts = departments.map((dept) => ({
            department: dept,
            count: employees.filter((emp) => emp.departmentName === dept.name).length,
        }));

        return deptCounts.reduce((max, curr) =>
            curr.count > max.count ? curr : max
        ).department;
    };

    const deptWithMost = getDepartmentWithMostEmployees();
    const maxEmployeesCount = deptWithMost
        ? employees.filter((emp) => emp.departmentName === deptWithMost.name).length
        : 0;

    // Filter departments
    const filteredDepartments = departments.filter((dept) =>
        dept.name.toLowerCase().includes(search.toLowerCase())
    );

    // Action menu handlers
    const handleActionClick = (
        event: React.MouseEvent<HTMLElement>,
        department: Department
    ) => {
        setAnchorEl(event.currentTarget);
        setSelectedDepartment(department);
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
        setSelectedDepartment(null);
    };

    const handleView = (department: Department) => {
        console.log("View department:", department);
        handleCloseMenu();
        // TODO: Open view modal
    };

    const handleEdit = (department: Department) => {
        setDepartmentToEdit(department);
        setEditModalOpen(true);
        handleCloseMenu();
    };

    const handleDelete = (department: Department) => {
        setDepartmentToDelete(department);
        setDeleteDialogOpen(true);
        handleCloseMenu();
    };

    const handleConfirmDelete = async () => {
        if (!departmentToDelete) return;

        try {
            setDeleting(true);
            await deleteDepartment(departmentToDelete.id);

            setDepartments(departments.filter((d) => d.id !== departmentToDelete.id));
            setDeleteDialogOpen(false);
            setDepartmentToDelete(null);
        } catch (e) {
            console.error("Failed to delete department:", e);
            setError("Failed to delete department");
        } finally {
            setDeleting(false);
        }
    };

    const headerStyle = {
        fontSize: "0.75rem",
        fontWeight: 600,
        color: "#6B7C85",
    };

    return (
        <Box
            sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 3,
            }}
        >
            {/* SUMMARY CARDS */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "1fr 1fr",
                        lg: "1fr 1fr",
                    },
                    gap: 2.5,
                }}
            >
                {/* Total Departments */}
                <Card
                    sx={{
                        borderRadius: 3,
                        boxShadow: "0 8px 25px rgba(32, 75, 87, 0.08)",
                        border: "1px solid rgba(32, 75, 87, 0.06)",
                    }}
                >
                    <CardContent
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            p: 3,
                        }}
                    >
                        <Box
                            sx={{
                                width: 52,
                                height: 52,
                                borderRadius: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "rgba(25, 123, 189, 0.1)",
                                color: "#197BBD",
                            }}
                        >
                            <Building2 size={26} />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                    mb: 0.5,
                                }}
                            >
                                Total Departments
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "1.8rem",
                                    fontWeight: 600,
                                    color: "#204B57",
                                }}
                            >
                                {departments.length}
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>

                {/* Department with Most Employees */}
                <Card
                    sx={{
                        borderRadius: 3,
                        boxShadow: "0 8px 25px rgba(32, 75, 87, 0.08)",
                        border: "1px solid rgba(32, 75, 87, 0.06)",
                    }}
                >
                    <CardContent
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            p: 3,
                        }}
                    >
                        <Box
                            sx={{
                                width: 52,
                                height: 52,
                                borderRadius: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "rgba(32, 75, 87, 0.1)",
                                color: "#204B57",
                            }}
                        >
                            <Building2 size={26} />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                    mb: 0.5,
                                }}
                            >
                                Largest Department
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "1.5rem",
                                    fontWeight: 600,
                                    color: "#204B57",
                                    mb: 0.5,
                                }}
                            >
                                {deptWithMost?.name || "—"}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.8rem",
                                    color: "#6B7C85",
                                }}
                            >
                                {maxEmployeesCount} employees
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Box>

            {/* SEARCH & CREATE BUTTON */}
            <Box
                sx={{
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <TextField
                    placeholder="Search departments..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    slotProps={{input:{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search size={19} style={{ marginRight: 8 }} />
                            </InputAdornment>
                        ),
                    },
                    }}
                    
                    sx={{
                        flex: 1,
                        maxWidth: 300,
                        "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            backgroundColor: "#FFFFFF",
                        },
                    }}
                />

                <Button
                    variant="contained"
                    startIcon={<Plus size={20} />}
                    onClick={() => setCreateModalOpen(true)}
                    sx={{
                        backgroundColor: "#197BBD",
                        textTransform: "none",
                        fontWeight: 600,
                    }}
                >
                    Create Department
                </Button>
            </Box>

            {/* TABLE */}
            <Card
                sx={{
                    borderRadius: 3,
                    boxShadow: "0 8px 25px rgba(32, 75, 87, 0.08)",
                    border: "1px solid rgba(32, 75, 87, 0.06)",
                    overflow: "hidden",
                }}
            >
                {/* Table Header */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 2fr 80px",
                        alignItems: "center",
                        px: 3,
                        py: 2,
                        backgroundColor: "#F8FAFC",
                        borderBottom: "1px solid rgba(32, 75, 87, 0.08)",
                    }}
                >
                    <Typography sx={headerStyle}>Department ID</Typography>
                    <Typography sx={headerStyle}>Name</Typography>
                    <Typography sx={headerStyle}>Actions</Typography>
                </Box>

                {/* Table Content */}
                {loading ? (
                    <Box
                        sx={{
                            minHeight: 250,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Typography sx={{ color: "#6B7C85", fontSize: "0.9rem" }}>
                            Loading departments...
                        </Typography>
                    </Box>
                ) : error ? (
                    <Box
                        sx={{
                            minHeight: 250,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Typography sx={{ color: "#D32F2F", fontSize: "0.95rem" }}>
                            {error}
                        </Typography>
                    </Box>
                ) : departments.length === 0 ? (
                    <Box
                        sx={{
                            minHeight: 250,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 1,
                            color: "#6B7C85",
                        }}
                    >
                        <Building2 size={36} strokeWidth={1.5} />
                        <Typography sx={{ fontSize: "0.95rem", fontWeight: 500 }}>
                            No departments found
                        </Typography>
                        <Typography sx={{ fontSize: "0.8rem" }}>
                            Create your first department to get started.
                        </Typography>
                    </Box>
                ) : (
                    filteredDepartments.map((department) => (
                        <Box
                            key={department.id}
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "1fr 2fr 80px",
                                alignItems: "center",
                                px: 3,
                                py: 2,
                                borderBottom: "1px solid rgba(32, 75, 87, 0.06)",
                                "&:hover": {
                                    backgroundColor: "#F8FAFC",
                                },
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                }}
                            >
                                #{department.id}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    fontWeight: 500,
                                    color: "#204B57",
                                }}
                            >
                                {department.name}
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <IconButton
                                    size="small"
                                    onClick={(e) => handleActionClick(e, department)}
                                    sx={{
                                        color: "#6B7C85",
                                        "&:hover": { color: "#197BBD" },
                                    }}
                                >
                                    <MoreHorizontal size={18} />
                                </IconButton>

                                <Menu
                                    anchorEl={anchorEl}
                                    open={selectedDepartment?.id === department.id && Boolean(anchorEl)}
                                    onClose={handleCloseMenu}
                                >
                                    <MenuItem onClick={() => handleView(department)}>
                                        <Eye size={16} style={{ marginRight: 8 }} />
                                        <Typography variant="body2">View</Typography>
                                    </MenuItem>

                                    <MenuItem onClick={() => handleEdit(department)}>
                                        <Pen size={16} style={{ marginRight: 8 }} />
                                        <Typography variant="body2">Edit</Typography>
                                    </MenuItem>

                                    <Divider />

                                    <MenuItem
                                        onClick={() => handleDelete(department)}
                                        sx={{ color: "#D32F2F" }}
                                    >
                                        <Trash2 size={16} style={{ marginRight: 8 }} />
                                        <Typography variant="body2">Delete</Typography>
                                    </MenuItem>
                                </Menu>
                            </Box>
                        </Box>
                    )).reverse()
                )}
            </Card>

            {/* MODALS & DIALOGS */}
            <CreateDepartmentModal
                open={createModalOpen}
                onClose={() => setCreateModalOpen(false)}
                onSuccess={async () => {
                    try {
                        const data = await getDepartments();
                        setDepartments(data);
                    } catch (e) {
                        console.error("Failed to refresh departments:", e);
                    }
                }}
            />

            <EditDepartmentModal
                open={editModalOpen}
                department={departmentToEdit}
                onClose={() => {
                    setEditModalOpen(false);
                    setDepartmentToEdit(null);
                }}
                onSuccess={async () => {
                    try {
                        const data = await getDepartments();
                        setDepartments(data);
                    } catch (e) {
                        console.error("Failed to refresh departments:", e);
                    }
                }}
                
            />
             <DeleteDepartmentDialog
                open={deleteDialogOpen}
                department={departmentToDelete}
                onConfirm={handleConfirmDelete}
                onCancel={() => {
                    setDeleteDialogOpen(false);
                    setDepartmentToDelete(null);
                }}
                loading={deleting}
            />

        
        </Box>
    );
}