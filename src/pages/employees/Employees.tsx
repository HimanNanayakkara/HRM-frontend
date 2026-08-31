import {Box,Button,Card,CardContent,FormControl,IconButton,InputAdornment,InputLabel,Menu,MenuItem,Select,TextField,Typography,Divider} from "@mui/material";
import EditEmployeeModal from "./components/EditEmployeeModal";
import {Users,UserPlus,Search,Filter,BriefcaseBusiness,Building2,Plus, MoreVertical, Eye, Pen, Trash2, MoreHorizontal,} from "lucide-react";
import { useEffect, useState } from "react";
import type { Employee } from "../../types/employee";
import { getEmployees,deleteEmployee  } from "../../service/employeeService";
import type { Department } from "../../types/department";
import { getDepartments } from "../../service/departmentService";
import AddEmployeeModal from "./components/AddemployeeModal";
import DeleteEmployeeDialog from "./components/DeleteEmployeeDialog";

export default function Employees() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [departments, setDepartments] = useState<Department[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState("");
    const [openAddModal, setOpenAddModal] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);

    const handleActionClick = (
        event: React.MouseEvent<HTMLElement>,
        employee: Employee
    ) => {
        setAnchorEl(event.currentTarget);
        setSelectedEmployee(employee);
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
        setSelectedEmployee(null);
    };

    const handleView = (employee: Employee) => {
        console.log("View employee:", employee);
        handleCloseMenu();
        // TODO: Open view modal
    };

    const handleEdit = (employee: Employee) => {
        setEmployeeToEdit(employee);
        setEditDialogOpen(true);
        handleCloseMenu();
    };

    const handleDelete = (employee: Employee) => {
        setEmployeeToDelete(employee);
        setDeleteDialogOpen(true);
        handleCloseMenu();
    };

    const handleConfirmDelete = async () => {
        if (!employeeToDelete) return;

        try {
            setDeleting(true);
            await deleteEmployee(employeeToDelete.id);
            
            // Remove from list
            setEmployees(employees.filter(e => e.id !== employeeToDelete.id));
            
            setDeleteDialogOpen(false);
            setEmployeeToDelete(null);
        } catch (error) {
            console.error("Failed to delete employee:", error);
            setError("Failed to delete employee");
        } finally {
            setDeleting(false);
        }
    };

    const handleCancelDelete = () => {
        setDeleteDialogOpen(false);
        setEmployeeToDelete(null);
    };

    useEffect(()=>{
        const loadEmployees=async()=>{
            try{
                setLoading(true);
                setError("");
                const data= await getEmployees();
                setEmployees(data);
            }catch(e){
                console.error("Failed to Load employees :",e);
                setError("Failed to load employees.");
            }finally{
                setLoading(false);
            }
        };
        loadEmployees();
    },[]);
    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                setError("");

                const [employeeData, departmentData] = await Promise.all([
                    getEmployees(),
                    getDepartments(),
                ]);

                setEmployees(employeeData);
                setDepartments(departmentData);

            } catch (e) {
                console.error("Failed to load employee data:", e);
                setError("Failed to load employees.");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);
    const filteredEmployees = employees.filter((employee) => {
        const searchTerm = search.toLowerCase().trim();

        const matchesSearch =
            !searchTerm ||
            employee.firstName.toLowerCase().includes(searchTerm) ||
            employee.lastName.toLowerCase().includes(searchTerm) ||
            employee.email.toLowerCase().includes(searchTerm) ||
            employee.jobTitle.toLowerCase().includes(searchTerm) ||
            employee.departmentName.toLowerCase().includes(searchTerm);

        const matchesDepartment =
            !selectedDepartment ||
            employee.departmentName === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });
    return (
        <Box
            sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 3,
            }}
        >

            {/* =========================
                SUMMARY CARDS
            ========================= */}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "1fr 1fr 1fr",
                        lg: "1fr 1fr 1fr",
                    },
                    gap: 2.5,
                }}
            >

                {/* Total Employees */}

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
                            <Users size={26} />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                    mb: 0.5,
                                }}
                            >
                                Total Employees
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "1.8rem",
                                    fontWeight: 600,
                                    color: "#204B57",
                                }}
                            >
                                {employees.length}
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>


                {/* Employees by Department */}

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
                                Departments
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


                {/* Latest Onboarding */}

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
                            <UserPlus size={26} />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                    mb: 0.5,
                                }}
                            >Latest Onboarding</Typography>
                            {employees.length > 0 ? (
                                <>
                                    <Typography
                                        sx={{
                                            fontSize: "1rem",
                                            fontWeight: 600,
                                            color: "#204B57",
                                        }}
                                    >
                                        {employees[employees.length - 1].firstName}{" "}
                                        {employees[employees.length - 1].lastName}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: "0.75rem",
                                            color: "#6B7C85",
                                        }}
                                    >
                                        {employees[employees.length - 1].jobTitle}
                                    </Typography>
                                </>
                            ) : (
                                <>
                                    <Typography
                                        sx={{
                                            fontSize: "1rem",
                                            fontWeight: 600,
                                            color: "#204B57",
                                        }}
                                    >
                                        No employees yet
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: "0.75rem",
                                            color: "#6B7C85",
                                        }}
                                    >
                                        Latest employee
                                    </Typography>
                                </>
                            )}
                        </Box>
                    </CardContent>
                </Card>

            </Box>





            {/* =========================
                SEARCH / FILTER / ADD
            ========================= */}

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    flexWrap: "wrap",
                }}
            >

                {/* Search */}

                <TextField
                    placeholder="Search employees..."
                    size="small"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    sx={{
                        flex: 1,
                        minWidth: 220,
                        maxWidth: 420,

                        "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            backgroundColor: "#FFFFFF",
                        },
                    }}
                    slotProps={{input:{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search size={19} />
                            </InputAdornment>
                        ),
                    },
                    }}
                />


                {/* Department Filter */}

                <FormControl
                    size="small"
                    sx={{
                        minWidth: 180,
                    }}
                >
                    <InputLabel>Department</InputLabel>

                    <Select
                        label="Department"
                        defaultValue=""
                        value={selectedDepartment}
                        onChange={(e)=>setSelectedDepartment(e.target.value)}
                        startAdornment={
                            <InputAdornment position="start">
                                <Filter size={17} />
                            </InputAdornment>
                        }
                        sx={{
                            borderRadius: 2,
                            backgroundColor: "#FFFFFF",
                        }}
                    >
                        <MenuItem value="">
                            All Departments
                        </MenuItem>

                        {departments.map((department)=>(
                            <MenuItem key={department.id} value={department.name}>
                                {department.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>


                {/* Add Employee */}

                <Button
                    variant="contained"
                    startIcon={<Plus size={18} />}
                    onClick={() => setOpenAddModal(true)}
                    
                    sx={{
                        minHeight: 40,
                        px: 2.5,
                        borderRadius: 2,
                        backgroundColor: "#197BBD",
                        textTransform: "none",
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 500,

                        "&:hover": {
                            backgroundColor: "#125E8A",
                        },
                    }}
                >
                    Add Employee
                </Button>

            </Box>


            {/* =========================
                EMPLOYEE TABLE
            ========================= */}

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
                        gridTemplateColumns:
                            "1fr 1.5fr 1.5fr 1.3fr 2fr 80px",

                        alignItems: "center",

                        px: 3,
                        py: 2,

                        backgroundColor: "#F8FAFC",

                        borderBottom:
                            "1px solid rgba(32, 75, 87, 0.08)",
                    }}
                >
                    <Typography sx={headerStyle}>
                        Employee ID
                    </Typography>

                    <Typography sx={headerStyle}>
                        Name
                    </Typography>

                    <Typography sx={headerStyle}>
                        Job Title
                    </Typography>

                    <Typography sx={headerStyle}>
                        Department
                    </Typography>

                    <Typography sx={headerStyle}>
                        Email
                    </Typography>

                    <Typography sx={headerStyle}>
                        Actions
                    </Typography>
                </Box>


                {/* table content */}

                {loading ? (
                    <Box
                        sx={{
                            minHeight: 250,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Typography
                            sx={{
                                color: "#6B7C85",
                                fontSize: "0.9rem",
                            }}
                        >
                            Loading employees...
                        </Typography>
                    </Box>
                ) : error ? (
                    <Box
                        sx={{
                            minHeight: 250,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 1,
                        }}
                    >
                        <Typography
                            sx={{
                                color: "#D32F2F",
                                fontSize: "0.95rem",
                                fontWeight: 500,
                            }}
                        >
                            {error}
                        </Typography>
                    </Box>
                ) : employees.length === 0 ? (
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
                        <BriefcaseBusiness
                            size={36}
                            strokeWidth={1.5}
                        />

                        <Typography
                            sx={{
                                fontSize: "0.95rem",
                                fontWeight: 500,
                            }}
                        >
                            No employees found
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: "0.8rem",
                            }}
                        >
                            Add your first employee to get started.
                        </Typography>
                    </Box>
                ) : (
                    filteredEmployees.map((employee) => (
                        <Box
                            key={employee.id}
                            sx={{
                                display: "grid",
                                gridTemplateColumns:
                                    "1fr 1.5fr 1.5fr 1.3fr 2fr 80px",

                                alignItems: "center",

                                px: 3,
                                py: 2,

                                borderBottom:
                                    "1px solid rgba(32, 75, 87, 0.06)",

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
                                #{employee.id}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    fontWeight: 500,
                                    color: "#204B57",
                                }}
                            >
                                {employee.firstName} {employee.lastName}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                }}
                            >
                                {employee.jobTitle}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                }}
                            >
                                {employee.departmentName}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                }}
                            >
                                {employee.email}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.8rem",
                                    color: "#6B7C85",
                                    
                                }}
                            >
                                {/* Actions */}
                                <Box sx={{ display: "flex", alignItems: "center",justifyContent: "center", gap: 1 }}>
                                <IconButton
                                    size="small"
                                    onClick={(e) => handleActionClick(e, employee)}
                                    sx={{
                                        color: "#6B7C85",
                                        "&:hover": { color: "#197BBD" },
                                    }}
                                >
                                    <MoreHorizontal size={18} />
                                </IconButton>

                                <Menu
                                    anchorEl={anchorEl}
                                    open={selectedEmployee?.id === employee.id && Boolean(anchorEl)}
                                    onClose={handleCloseMenu}
                                >
                                    <MenuItem onClick={() => handleView(employee)}>
                                        <Eye size={16} />
                                        <Typography variant="body2" sx={{ml:2}}>View</Typography>
                                    </MenuItem>

                                    <MenuItem onClick={() => handleEdit(employee)}>
                                        <Pen size={16}  />
                                        <Typography variant="body2"sx={{ml:2}}>Edit</Typography>
                                    </MenuItem>

                                    

                                    <MenuItem onClick={() => handleDelete(employee)} sx={{ color: "#D32F2F" }}>
                                        <Trash2 size={16}  />
                                        <Typography variant="body2"sx={{ml:2}}>Delete</Typography>
                                    </MenuItem>
                                </Menu>
                            </Box>
                            </Typography>
                                                        
                        </Box>
                    )).reverse()
                )}
            </Card>
            <AddEmployeeModal
                open={openAddModal}
                onClose={() => setOpenAddModal(false)}
                onSuccess={async () => {
                    try {
                        const data = await getEmployees();
                        setEmployees(data);
                    } catch (e) {
                        console.error("Failed to refresh employees:", e);
                    }
                }}
            />
            <DeleteEmployeeDialog
                open={deleteDialogOpen}
                employee={employeeToDelete}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                loading={deleting}
            />
            <EditEmployeeModal
                open={editDialogOpen}
                employee={employeeToEdit}
                onClose={() => {
                    setEditDialogOpen(false);
                    setEmployeeToEdit(null);
                }}
                onSuccess={async () => {
                    try {
                        const data = await getEmployees();
                        setEmployees(data);
                    } catch (e) {
                        console.error("Failed to refresh employees:", e);
                    }
                }}
            />

        </Box>
    );
}


/* =========================
   TABLE HEADER STYLE
========================= */

const headerStyle = {
    fontSize: "0.75rem",
    fontWeight: 600,
    color: "#6B7C85",
};