import {
    Box,
    Button,
    Card,
    CardContent,
    FormControl,
    InputAdornment,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
    Pagination, 
    IconButton,
    Menu,
    ListItemIcon,
    ListItemText
} from "@mui/material";

import {
    FolderKanban,
    Search,
    Filter,
    Plus,
    CalendarDays,
    CircleCheck,
    CircleX,
    Clock3,
    MoreHorizontal,
    Eye,
    UserPlus,
    UserMinus,
    Pen,
    Trash2,
} from "lucide-react";

import { useEffect, useState } from "react";

import type {
    Project,
    ProjectStatus,
} from "../../types/project";

import {
    getProjects,
    searchProjects,
} from "../../service/projectService";

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [selectedStatus, setSelectedStatus] =
        useState<ProjectStatus | "">("");
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [actionAnchor, setActionAnchor] =useState<null | HTMLElement>(null);
    const [selectedProject, setSelectedProject] =useState<Project | null>(null);
    
    const handleActionClick = (
        event: React.MouseEvent<HTMLElement>,
        project: Project
    ) => {
        setActionAnchor(event.currentTarget);
        setSelectedProject(project);
    };
     const handleActionClose = () => {
        setActionAnchor(null);
    };

    const loadProjects = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getProjects();

            setProjects(data);
        } catch (error) {
            console.error("Failed to load projects:", error);
            setError("Failed to load projects.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProjects();
    }, []);
    useEffect(() => {
    const timer = setTimeout(async () => {
        try {
            setLoading(true);
            setError("");

            const data = await searchProjects({
                name: search.trim() || undefined,
                projectStatus: selectedStatus || undefined,
                page: 0,
                size: 5,
            });

            setProjects(data.content);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error("Failed to search projects:", error);
            setError("Failed to load projects.");
        } finally {
            setLoading(false);
        }
    }, 300);

    return () => clearTimeout(timer);
}, [search, selectedStatus]);

    const handleStatusChange = async (
        status: ProjectStatus | ""
    ) => {
        setSelectedStatus(status);

        try {
            setLoading(true);
            setError("");

            const data = await searchProjects({
                name: search.trim() || undefined,
                projectStatus: status || undefined,
            });

            setProjects(data.content);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error("Failed to filter projects:", error);
            setError("Failed to filter projects.");
        } finally {
            setLoading(false);
        }
    };

    const totalProjects = projects.length;

    const plannedProjects = projects.filter(
        (project) => project.projectStatus === "PLANNED"
    ).length;

    const activeProjects = projects.filter(
        (project) => project.projectStatus === "ACTIVE"
    ).length;

    const completedProjects = projects.filter(
        (project) => project.projectStatus === "COMPLETED"
    ).length;

    const cancelledProjects = projects.filter(
        (project) => project.projectStatus === "CANCELLED"
    ).length;

    return (
        <Box
            sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 3,
            }}
        >
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "1fr 1fr",
                        md: "repeat(3, 1fr)",
                        lg: "repeat(5, 1fr)",
                    },
                    gap: 2,
                }}
            >
                <SummaryCard
                    icon={<FolderKanban size={25} />}
                    title="Total Projects"
                    value={totalProjects}
                />

                <SummaryCard
                    icon={<Clock3 size={25} />}
                    title="Planned"
                    value={plannedProjects}
                />

                <SummaryCard
                    icon={<CircleCheck size={25} />}
                    title="Active"
                    value={activeProjects}
                />

                <SummaryCard
                    icon={<CalendarDays size={25} />}
                    title="Completed"
                    value={completedProjects}
                />

                <SummaryCard
                    icon={<CircleX size={25} />}
                    title="Cancelled"
                    value={cancelledProjects}
                />
            </Box>

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    flexWrap: "wrap",
                }}
            >
                <TextField
                    placeholder="Search projects..."
                    size="small"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                   
                    sx={{
                        flex: 1,
                        minWidth: 220,
                        maxWidth: 420,
                        "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            backgroundColor: "#FFFFFF",
                        },
                    }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search size={19} />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                <FormControl
                    size="small"
                    sx={{ minWidth: 180 }}
                >
                    <InputLabel>Status</InputLabel>

                    <Select
                        label="Status"
                        value={selectedStatus}
                        onChange={(event) =>
                            handleStatusChange(
                                event.target.value as
                                    | ProjectStatus
                                    | ""
                            )
                        }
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
                            All Projects
                        </MenuItem>

                        <MenuItem value="PLANNED">
                            Planned
                        </MenuItem>

                        <MenuItem value="ACTIVE">
                            Active
                        </MenuItem>

                        <MenuItem value="COMPLETED">
                            Completed
                        </MenuItem>

                        <MenuItem value="CANCELLED">
                            Cancelled
                        </MenuItem>
                    </Select>
                </FormControl>

                <Button
                    variant="contained"
                    startIcon={<Plus size={18} />}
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
                    Create Project
                </Button>
            </Box>

            <Card
                sx={{
                    borderRadius: 3,
                    boxShadow:
                        "0 8px 25px rgba(32, 75, 87, 0.08)",
                    border:
                        "1px solid rgba(32, 75, 87, 0.06)",
                    overflow: "hidden",
                }}
            >
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns:
                            "0.7fr 1.8fr 1.2fr 1.2fr 1.2fr 1.4fr 80px",
                        alignItems: "center",
                        px: 3,
                        py: 2,
                        backgroundColor: "#F8FAFC",
                        borderBottom:
                            "1px solid rgba(32, 75, 87, 0.08)",
                        minWidth: 900,
                    }}
                >
                    <Typography sx={headerStyle}>
                        ID
                    </Typography>

                    <Typography sx={headerStyle}>
                        Project
                    </Typography>

                    <Typography sx={headerStyle}>
                        Start Date
                    </Typography>

                    <Typography sx={headerStyle}>
                        End Date
                    </Typography>

                    <Typography sx={headerStyle}>
                        Status
                    </Typography>

                    <Typography sx={headerStyle}>
                        Manager
                    </Typography>

                    <Typography sx={headerStyle}>
                        Actions
                    </Typography>
                </Box>

                {loading ? (
                    <EmptyState text="Loading projects..." />
                ) : error ? (
                    <EmptyState text={error} error />
                ) : projects.length === 0 ? (
                    <EmptyState
                        text="No projects found"
                        subtitle="Create your first project to get started."
                    />
                ) : (
                    projects.map((project) => (
                        <ProjectRow
                            key={project.id}
                            project={project}
                            handleActionClick={handleActionClick}
                        />
                    ))
                )}
                {totalPages > 1 && (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            py: 2,
                        }}
                    >
                        <Pagination
                            count={totalPages}
                            page={page + 1}
                            onChange={(_, value) => setPage(value - 1)}
                            color="primary"
                        />
                    </Box>
                )}

            </Card>
            <Menu
                anchorEl={actionAnchor}
                open={Boolean(actionAnchor)}
                onClose={handleActionClose}
                slotProps={{
                    paper: {
                        sx: {
                            mt: 1,
                            minWidth: 190,
                            borderRadius: 2,
                            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.18)",
                            border: "none",
                            p: 0.5,
                            
                        },

                    },
                }}
            >
                <MenuItem onClick={() => {
                    handleActionClose();
                    console.log("View", selectedProject);
                }}>
                    <ListItemIcon>
                        <Eye size={16} />
                    </ListItemIcon>
                    <ListItemText>View</ListItemText>
                </MenuItem>

                <MenuItem onClick={() => {
                    handleActionClose();
                    console.log("Edit", selectedProject);
                }}>
                    <ListItemIcon>
                        <Pen size={16} />
                    </ListItemIcon>
                    <ListItemText>Edit</ListItemText>
                </MenuItem>

                <MenuItem onClick={() => {
                    handleActionClose();
                    console.log("Assign Employee", selectedProject);
                }}>
                    <ListItemIcon>
                        <UserPlus size={16} />
                    </ListItemIcon>
                    <ListItemText>Assign Employee</ListItemText>
                </MenuItem>

                <MenuItem onClick={() => {
                    handleActionClose();
                    console.log("Remove Employee", selectedProject);
                }}>
                    <ListItemIcon>
                        <UserMinus size={16} />
                    </ListItemIcon>
                    <ListItemText>Remove Employee</ListItemText>
                </MenuItem>

                <MenuItem
                    onClick={() => {
                        handleActionClose();
                        console.log("Delete", selectedProject);
                    }}
                    sx={{
                        color: "#D32F2F",

                        "&:hover": {
                            backgroundColor: "rgba(211, 47, 47, 0.06)",
                        },

                        "& .MuiListItemIcon-root": {
                            color: "#D32F2F",
                        },
                    }}
                >
                    <ListItemIcon>
                        <Trash2 size={16} />
                    </ListItemIcon>
                    <ListItemText>Delete</ListItemText>
                </MenuItem>
            </Menu>
        </Box>
    );
}

function SummaryCard({
    icon,
    title,
    value,
}: {
    icon: React.ReactNode;
    title: string;
    value: number;
}) {
    return (
        <Card
            sx={{
                borderRadius: 3,
                boxShadow:
                    "0 8px 25px rgba(32, 75, 87, 0.08)",
                border:
                    "1px solid rgba(32, 75, 87, 0.06)",
            }}
        >
            <CardContent
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    p: 2.5,
                }}
            >
                <Box
                    sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor:
                            "rgba(25, 123, 189, 0.1)",
                        color: "#197BBD",
                    }}
                >
                    {icon}
                </Box>

                <Box>
                    <Typography
                        sx={{
                            fontSize: "0.78rem",
                            color: "#6B7C85",
                        }}
                    >
                        {title}
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: "1.6rem",
                            fontWeight: 600,
                            color: "#204B57",
                        }}
                    >
                        {value}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
}

function ProjectRow({
    project,
    handleActionClick,
}: {
    project: Project;
    handleActionClick: (
        event: React.MouseEvent<HTMLElement>,
        project: Project
    ) => void;
}) {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns:
                    "0.7fr 1.8fr 1.2fr 1.2fr 1.2fr 1.4fr 80px",
                alignItems: "center",
                px: 3,
                py: 2,
                minWidth: 900,
                borderBottom:
                    "1px solid rgba(32, 75, 87, 0.06)",
                "&:hover": {
                    backgroundColor: "#F8FAFC",
                },
            }}
        >
            <Typography sx={cellStyle}>
                #{project.id}
            </Typography>

            <Box>
                <Typography
                    sx={{
                        fontSize: "0.85rem",
                        fontWeight: 500,
                        color: "#204B57",
                    }}
                >
                    {project.name}
                </Typography>
            </Box>

            <Typography sx={cellStyle}>
                {project.startDate}
            </Typography>

            <Typography sx={cellStyle}>
                {project.endDate}
            </Typography>

            <Typography
                sx={{
                    ...cellStyle,
                    fontWeight: 500,
                }}
            >
                {project.projectStatus}
            </Typography>

            <Typography sx={cellStyle}>
                {project.managerName}
            </Typography>

            <IconButton
                onClick={(event) =>
                    handleActionClick(event, project)
                }
                size="small"
                sx={{
                    color: "#6B7C85",
                    borderRadius: 2,
                    "&:hover": {
                        backgroundColor:
                            "rgba(25, 123, 189, 0.08)",
                        color: "#197BBD",
                    },
                }}
            >
                <MoreHorizontal size={20} />
            </IconButton>
        </Box>
    );
}

function EmptyState({
    text,
    subtitle,
    error = false,
}: {
    text: string;
    subtitle?: string;
    error?: boolean;
}) {
    return (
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
            <FolderKanban
                size={36}
                strokeWidth={1.5}
            />

            <Typography
                sx={{
                    color: error ? "#D32F2F" : "#6B7C85",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                }}
            >
                {text}
            </Typography>

            {subtitle && (
                <Typography
                    sx={{
                        color: "#6B7C85",
                        fontSize: "0.8rem",
                    }}
                >
                    {subtitle}
                </Typography>
            )}
        </Box>
    );
}

const headerStyle = {
    fontSize: "0.75rem",
    fontWeight: 600,
    color: "#6B7C85",
};

const cellStyle = {
    fontSize: "0.85rem",
    color: "#6B7C85",
};