import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Alert, useTheme } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomTextField from "../../../common/CustomTextField";
import { createJob, getJobs } from "../../../service/jobService";

interface CreateJobModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const validationSchema = yup.object({
  title: yup.string().required("Job title is required"),
});

interface JobFormData {
  title: string;
}

export default function CreateJobModal({
  open,
  onClose,
  onSuccess,
}: CreateJobModalProps) {
  const theme = useTheme();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<JobFormData>({
    resolver: yupResolver(validationSchema),
  });

  const handleClose = () => {
    reset();
    setServerError("");
    onClose();
  };

  const onSubmit = async (data: JobFormData) => {
    try {
      setServerError("");
      setLoading(true);

      // Check for duplicate names
      const existingJobs = await getJobs();
      const isDuplicate = existingJobs.some(
        (job) => job.title.toLowerCase() === data.title.toLowerCase()
      );

      if (isDuplicate) {
        setServerError("A job with this title already exists.");
        return;
      }

      await createJob(data.title);

      reset();
      onSuccess();
      handleClose();
    } catch (error) {
      console.error("Failed to create job:", error);
      setServerError("Failed to create job. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={(event, reason) => {
        if (reason === "backdropClick") return;
        handleClose();
      }}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle sx={{ color: theme.palette.primary.main }}>
        Create Job
      </DialogTitle>

      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
        {serverError && <Alert severity="error">{serverError}</Alert>}

        <CustomTextField
          label="Job Title"
          {...register("title")}
          error={!!errors.title}
          helperText={errors.title?.message}
          sx={{mt:2}}
        />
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
          {loading ? "Creating..." : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}