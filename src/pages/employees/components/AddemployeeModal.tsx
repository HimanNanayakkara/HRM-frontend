import {Box,Button,MenuItem,Modal,Typography} from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomTextField from "../../../common/CustomTextField";
import { getDepartments } from "../../../service/departmentService";
import { getJobs } from "../../../service/jobService";
import { createEmployee } from "../../../service/employeeService";
import type { Department } from "../../../types/department";
import type { Job } from "../../../types/job";
import type { EmployeeRequest } from "../../../types/employee";

interface AddEmployeeModalProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const schema = yup.object({
    firstName: yup
        .string()
        .trim()
        .required("First name is required"),

    lastName: yup
        .string()
        .trim()
        .required("Last name is required"),

    email: yup
        .string()
        .trim()
        .email("Invalid email format")
        .required("Email is required"),

    phone: yup
        .string()
        .trim()
        .optional()
        .default(""),

    salary: yup
        .number()
        .transform((value, originalValue) =>
            originalValue === "" ? undefined : value
        )
        .min(0, "Salary cannot be negative")
        .optional(),

    hireDate: yup
        .string()
        .required("Hire date is required"),

    dateOfBirth: yup
        .string()
        .required("Date of birth is required"),

    departmentId: yup
        .number()
        .transform((value, originalValue) =>
            originalValue === "" ? undefined : value
        )
        .required("Department is required"),

    jobId: yup
        .number()
        .transform((value, originalValue) =>
            originalValue === "" ? undefined : value
        )
        .required("Job is required"),
});

export default function AddEmployeeModal({
    open,
    onClose,
    onSuccess,
}: AddEmployeeModalProps) {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loadingOptions, setLoadingOptions] = useState(false);
    const [serverError, setServerError] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<EmployeeRequest>({
        resolver: yupResolver(schema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            salary: undefined,
            hireDate: "",
            dateOfBirth: "",
            departmentId: undefined,
            jobId: undefined,
        },
    });

    useEffect(() => {
        if (!open) {
            return;
        }

        const loadOptions = async () => {
            try {
                setLoadingOptions(true);
                setServerError("");

                const [departmentData, jobData] = await Promise.all([
                    getDepartments(),
                    getJobs(),
                ]);

                setDepartments(departmentData);
                setJobs(jobData);
            } catch (error) {
                console.error("Failed to load employee form data:", error);
                setServerError(
                    "Failed to load departments and jobs."
                );
            } finally {
                setLoadingOptions(false);
            }
        };

        loadOptions();
    }, [open]);

    const onSubmit = async (data: EmployeeRequest) => {
        try {
            setServerError("");

            await createEmployee(data);

            reset();
            onSuccess();
            onClose();
        } catch (error) {
            console.error("Failed to create employee:", error);

            setServerError(
                "Failed to create employee. Please try again."
            );
        }
    };

    const handleCancel = () => {
        if (isSubmitting) {
            return;
        }

        reset();
        setServerError("");
        onClose();
    };

    return (
        <Modal
            open={open}
            onClose={(_, reason) => {
                if (
                    reason === "backdropClick" ||
                    reason === "escapeKeyDown"
                ) {
                    return;
                }

                handleCancel();
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: {
                        xs: "90%",
                        sm: 600,
                    },
                    maxHeight: "90vh",
                    overflowY: "auto",
                    backgroundColor: "#FFFFFF",
                    borderRadius: 3,
                    p: 4,
                    boxShadow:
                        "0 20px 60px rgba(32, 75, 87, 0.2)",
                }}
            >
                <Typography
                    sx={{
                        fontSize: "1.4rem",
                        fontWeight: 600,
                        color: "#204B57",
                    }}
                >
                    Add Employee
                </Typography>

                <Typography
                    sx={{
                        fontSize: "0.85rem",
                        color: "#6B7C85",
                        mt: 0.5,
                        mb: 3,
                    }}
                >
                    Add a new employee to your organization.
                </Typography>

                {serverError && (
                    <Typography
                        sx={{
                            color: "#D32F2F",
                            fontSize: "0.85rem",
                            mb: 2,
                        }}
                    >
                        {serverError}
                    </Typography>
                )}

                <Box
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                    }}
                >
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "1fr 1fr",
                            },
                            gap: 2,
                        }}
                    >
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
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "1fr 1fr",
                            },
                            gap: 2,
                        }}
                    >
                    <CustomTextField
                        label="Phone"
                        {...register("phone")}
                        error={!!errors.phone}
                        helperText={errors.phone?.message}
                    />

                    <CustomTextField
                        label="Salary"
                        type="number"
                        {...register("salary", {
                            valueAsNumber: true,
                        })}
                        error={!!errors.salary}
                        helperText={errors.salary?.message}
                    />

                    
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
                                input:{
                                    type:"date"
                                }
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
                                input:{
                                    type:"date"
                                }
                            }}
                        />
                    

                    <CustomTextField
                        select
                        label="Department"
                        defaultValue=""
                        {...register("departmentId")}
                        error={!!errors.departmentId}
                        helperText={errors.departmentId?.message}
                        disabled={loadingOptions}
                    >
                        <MenuItem value="">
                            Select Department
                        </MenuItem>

                        {departments.map((department) => (
                            <MenuItem
                                key={department.id}
                                value={department.id}
                            >
                                {department.name}
                            </MenuItem>
                        ))}
                    </CustomTextField>

                    <CustomTextField
                        select
                        label="Job"
                        defaultValue=""
                        {...register("jobId")}
                        error={!!errors.jobId}
                        helperText={errors.jobId?.message}
                        disabled={loadingOptions}
                    >
                        <MenuItem value="">
                            Select Job
                        </MenuItem>

                        {jobs.map((job) => (
                            <MenuItem
                                key={job.id}
                                value={job.id}
                            >
                                {job.title}
                            </MenuItem>
                        ))}
                    </CustomTextField>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: 1.5,
                            mt: 2,
                        }}
                    >
                        <Button
                            type="button"
                            onClick={handleCancel}
                            disabled={isSubmitting}
                            sx={{
                                textTransform: "none",
                                borderRadius: 2,
                                color: "#204B57",
                            }}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={
                                isSubmitting ||
                                loadingOptions
                            }
                            sx={{
                                textTransform: "none",
                                borderRadius: 2,
                                px: 3,
                                backgroundColor: "#197BBD",

                                "&:hover": {
                                    backgroundColor: "#125E8A",
                                },
                            }}
                        >
                            {isSubmitting
                                ? "Adding..."
                                : "Add Employee"}
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Modal>
    );
}