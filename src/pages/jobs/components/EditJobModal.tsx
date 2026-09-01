import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Alert, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomTextField from "../../../common/CustomTextField";
import { updateJob, getJobs } from "../../../service/jobService";
import type { Job } from "../../../types/job";

interface EditJobModalProps {
  open: boolean;
  job: Job | null;
  onClose: () => void;
  onSuccess: () => void;
}

const validationSchema = yup.object({
  title: yup.string().required("Job title is required"),
});

interface JobFormData {
  title: string;
}

export default function EditJobModal({
  open,
  job,
  onClose,
  onSuccess,
}: EditJobModalProps) {
  const theme = useTheme();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<JobFormData>({
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    if (job && open) {
      setValue("title", job.title);
    }
  }, [job, open, setValue]);

  const handleClose = () => {
    reset();
    setServerError("");
    onClose();
  };

  const onSubmit = async (data: JobFormData) => {
    if (!job) return;

    try {
      setServerError("");
      setLoading(true);

      // Check for duplicate names (excluding current job)
      const existingJobs = await getJobs();
      const isDuplicate = existingJobs.some(
        (j) =>
          j.title.toLowerCase() === data.title.toLowerCase() &&
          j.id !== job.id
      );

      if (isDuplicate) {
        setServerError("A job with this title already exists.");
        return;
      }

      await updateJob(job.id, data.title);

      reset();
      onSuccess();
      handleClose();
    } catch (error) {
      console.error("Failed to update job:", error);
      setServerError("Failed to update job. Please try again.");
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
        Edit Job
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
          {loading ? "Updating..." : "Edit"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}