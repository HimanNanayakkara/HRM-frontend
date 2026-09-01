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
import { Briefcase, Plus, Search, MoreHorizontal, Pen, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import type { Job } from "../../types/job";
import { getJobs, deleteJob } from "../../service/jobService";
import CreateJobModal from "./components/CreateJobModal";
import EditJobModal from "./components/EditJobModal";
import DeleteJobDialog from "./components/DeleteJobDialog";

export default function Jobs() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);

    // Modal states
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [jobToEdit, setJobToEdit] = useState<Job | null>(null);
    const [jobToDelete, setJobToDelete] = useState<Job | null>(null);
    const [deleting, setDeleting] = useState(false);

    // Load jobs
    useEffect(() => {
        const loadJobs = async () => {
            try {
                setLoading(true);
                setError("");

                const jobData = await getJobs();
                setJobs(jobData);
            } catch (e) {
                console.error("Failed to load jobs:", e);
                setError("Failed to load jobs.");
            } finally {
                setLoading(false);
            }
        };

        loadJobs();
    }, []);

    // Filter jobs
    const filteredJobs = jobs.filter((job) =>
        job.title.toLowerCase().includes(search.toLowerCase())
    );

    // Action menu handlers
    const handleActionClick = (
        event: React.MouseEvent<HTMLElement>,
        job: Job
    ) => {
        setAnchorEl(event.currentTarget);
        setSelectedJob(job);
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
        setSelectedJob(null);
    };

    const handleEdit = (job: Job) => {
        setJobToEdit(job);
        setEditModalOpen(true);
        handleCloseMenu();
    };

    const handleDelete = (job: Job) => {
        setJobToDelete(job);
        setDeleteDialogOpen(true);
        handleCloseMenu();
    };

    const handleConfirmDelete = async () => {
        if (!jobToDelete) return;

        try {
            setDeleting(true);
            await deleteJob(jobToDelete.id);

            setJobs(jobs.filter((j) => j.id !== jobToDelete.id));
            setDeleteDialogOpen(false);
            setJobToDelete(null);
        } catch (e) {
            console.error("Failed to delete job:", e);
            setError("Failed to delete job");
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
            {/* TOTAL JOBS CARD (CENTERED) */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <Card
                    sx={{
                        borderRadius: 3,
                        boxShadow: "0 8px 25px rgba(32, 75, 87, 0.08)",
                        border: "1px solid rgba(32, 75, 87, 0.06)",
                        width: "100%",
                        maxWidth: 300,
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
                            <Briefcase size={26} />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    color: "#6B7C85",
                                    mb: 0.5,
                                }}
                            >
                                Total Jobs
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "1.8rem",
                                    fontWeight: 600,
                                    color: "#204B57",
                                }}
                            >
                                {jobs.length}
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
                    placeholder="Search jobs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    slotProps={{input:{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search size={19} />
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
                    Create Job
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
                    <Typography sx={headerStyle}>Job ID</Typography>
                    <Typography sx={headerStyle}>Title</Typography>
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
                            Loading jobs...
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
                ) : jobs.length === 0 ? (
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
                        <Briefcase size={36} strokeWidth={1.5} />
                        <Typography sx={{ fontSize: "0.95rem", fontWeight: 500 }}>
                            No jobs found
                        </Typography>
                        <Typography sx={{ fontSize: "0.8rem" }}>
                            Create your first job to get started.
                        </Typography>
                    </Box>
                ) : (
                    filteredJobs.map((job) => (
                        <Box
                            key={job.id}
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
                                #{job.id}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "0.85rem",
                                    fontWeight: 500,
                                    color: "#204B57",
                                }}
                            >
                                {job.title}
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
                                    onClick={(e) => handleActionClick(e, job)}
                                    sx={{
                                        color: "#6B7C85",
                                        "&:hover": { color: "#197BBD" },
                                    }}
                                >
                                    <MoreHorizontal size={18} />
                                </IconButton>

                                <Menu
                                    anchorEl={anchorEl}
                                    open={selectedJob?.id === job.id && Boolean(anchorEl)}
                                    onClose={handleCloseMenu}
                                >
                                    <MenuItem onClick={() => handleEdit(job)}>
                                        <Pen size={16} style={{ marginRight: 8 }} />
                                        <Typography variant="body2">Edit</Typography>
                                    </MenuItem>


                                    <MenuItem
                                        onClick={() => handleDelete(job)}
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
            <CreateJobModal
                open={createModalOpen}
                onClose={() => setCreateModalOpen(false)}
                onSuccess={async () => {
                    try {
                        const data = await getJobs();
                        setJobs(data);
                    } catch (e) {
                        console.error("Failed to refresh jobs:", e);
                    }
                }}
            />

            <EditJobModal
                open={editModalOpen}
                job={jobToEdit}
                onClose={() => {
                    setEditModalOpen(false);
                    setJobToEdit(null);
                }}
                onSuccess={async () => {
                    try {
                        const data = await getJobs();
                        setJobs(data);
                    } catch (e) {
                        console.error("Failed to refresh jobs:", e);
                    }
                }}
            />

            <DeleteJobDialog
                open={deleteDialogOpen}
                job={jobToDelete}
                onConfirm={handleConfirmDelete}
                onCancel={() => {
                    setDeleteDialogOpen(false);
                    setJobToDelete(null);
                }}
                loading={deleting}
            />
        </Box>
    );
}