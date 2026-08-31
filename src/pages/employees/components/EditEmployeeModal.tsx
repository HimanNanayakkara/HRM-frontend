import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
        Alert,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type { Employee } from "../../../types/employee";
import type { Department } from "../../../types/department";
import type { Job } from "../../../types/job";
import { getDepartments } from "../../../service/departmentService";
import { getJobs } from "../../../service/jobService";
import { updateEmployee } from "../../../service/employeeService";
import CustomTextField from "../../../common/CustomTextField";

interface EditEmployeeModalProps {
    open: boolean;
    employee: Employee | null;
    onClose: () => void;
    onSuccess: (updatedEmployee: Employee) => void;
}

const validationSchema = yup.object({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    phone: yup.string().required("Phone is required"),
    salary: yup
        .number()
        .positive("Salary must be positive")
        .required("Salary is required"),
    hireDate: yup.string().required("Hire date is required"),
    dateOfBirth: yup.string().required("Date of birth is required"),
    departmentId: yup.number().required("Department is required"),
    jobId: yup.number().required("Job is required"),
});

interface EmployeeFormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    salary: number;
    hireDate: string;
    dateOfBirth: string;
    departmentId: number;
    jobId: number;
}

export default function EditEmployeeModal({
    open,
    employee,
    onClose,
    onSuccess,
}: EditEmployeeModalProps) {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
    } = useForm<EmployeeFormData>({
        resolver: yupResolver(validationSchema),
    });

    // Load departments and jobs
    useEffect(() => {
        const loadOptions = async () => {
            try {
                const [deptData, jobData] = await Promise.all([
                    getDepartments(),
                    getJobs(),
                ]);
                setDepartments(deptData);
                setJobs(jobData);
            } catch (error) {
                console.error("Failed to load form options:", error);
            }
        };

        if (open) {
            loadOptions();
        }
    }, [open]);

    // Pre-fill form when employee changes
    useEffect(() => {
        if (employee && open) {
            setValue("firstName", employee.firstName);
            setValue("lastName", employee.lastName);
            setValue("email", employee.email);
            setValue("phone", employee.phone);
            setValue("salary", employee.salary);
            setValue("hireDate", employee.hireDate);
            setValue("dateOfBirth", employee.dateOfBirth);
            
            // Find department ID by name
            const dept = departments.find(d => d.name === employee.departmentName);
            if (dept) setValue("departmentId", dept.id);
            
            // Find job ID by title
            const job = jobs.find(j => j.title === employee.jobTitle);
            if (job) setValue("jobId", job.id);
        }
    }, [employee, open, departments, jobs, setValue]);

    const handleClose = () => {
        reset();
        setServerError("");
        onClose();
    };

    const onSubmit = async (data: EmployeeFormData) => {
        if (!employee) return;

        try {
            setServerError("");
            setLoading(true);

            const updatedEmployee = await updateEmployee(employee.id, data);

            reset();
            onSuccess(updatedEmployee);
            handleClose();
        } catch (error) {
            console.error("Failed to update employee:", error);
            setServerError("Failed to update employee. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle>Edit Employee</DialogTitle>

            <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
                {serverError && (
                    <Alert severity="error" sx={{ mb: 1 }}>
                        {serverError}
                    </Alert>
                )}

                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                    <CustomTextField
                        label="First Name"
                        {...register("firstName")}
                        error={!!errors.firstName}
                        helperText={errors.firstName?.message}
                    />

                    <CustomTextField
                        label="Last Name"
                        {...register("lastName")}
                        error={!!errors.lastName}
                        helperText={errors.lastName?.message}
                    />
                </Box>

                <CustomTextField
                    label="Email"
                    type="email"
                    {...register("email")}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                />

                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                    <CustomTextField
                        label="Phone"
                        {...register("phone")}
                        error={!!errors.phone}
                        helperText={errors.phone?.message}
                    />

                    <CustomTextField
                        label="Salary"
                        type="number"
                        {...register("salary", { valueAsNumber: true })}
                        error={!!errors.salary}
                        helperText={errors.salary?.message}
                    />
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                    <CustomTextField
                        label="Date of Birth"
                        type="date"
                        {...register("dateOfBirth")}
                        error={!!errors.dateOfBirth}
                        helperText={errors.dateOfBirth?.message}
                        slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                            input: {
                                type: "date",
                            },
                        }}
                    />

                    <CustomTextField
                        label="Hire Date"
                        type="date"
                        {...register("hireDate")}
                        error={!!errors.hireDate}
                        helperText={errors.hireDate?.message}
                        slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                            input: {
                                type: "date",
                            },
                        }}
                    />
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                    <FormControl fullWidth error={!!errors.departmentId}>
                        <InputLabel>Department</InputLabel>
                        <Select
                            label="Department"
                            {...register("departmentId", { valueAsNumber: true })}
                        >
                            {departments.map((dept) => (
                                <MenuItem key={dept.id} value={dept.id}>
                                    {dept.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <FormControl fullWidth error={!!errors.jobId}>
                        <InputLabel>Job</InputLabel>
                        <Select
                            label="Job"
                            {...register("jobId", { valueAsNumber: true })}
                        >
                            {jobs.map((job) => (
                                <MenuItem key={job.id} value={job.id}>
                                    {job.title}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 1 }}>
                <Button onClick={handleClose} disabled={loading}>
                    Cancel
                </Button>

                <Button
                    onClick={handleSubmit(onSubmit)}
                    variant="contained"
                    disabled={loading}
                >
                    {loading ? "Updating..." : "Edit Employee"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}