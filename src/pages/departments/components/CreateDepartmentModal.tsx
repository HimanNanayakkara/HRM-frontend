import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Alert, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomTextField from "../../../common/CustomTextField";
import { createDepartment, getDepartments } from "../../../service/departmentService";

interface CreateDepartmentModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const validationSchema = yup.object({
  name: yup.string().required("Department name is required"),
});

interface DepartmentFormData {
  name: string;
}

export default function CreateDepartmentModal({
  open,
  onClose,
  onSuccess,
}: CreateDepartmentModalProps) {
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  

  const {
    register,  
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DepartmentFormData>({
    resolver: yupResolver(validationSchema),
  });
  useEffect(() => {
  if (!open) {
    reset();
    setServerError("");
  }
}, [open, reset]);

  const handleClose = () => {
    reset();
    setServerError("");
    onClose();
  };

  const onSubmit = async (data: DepartmentFormData) => {
    try {
      setServerError("");
      setLoading(true);
      const existingDepts = await getDepartments();
      const isDuplicate = existingDepts.some(
        (dept) => dept.name.toLowerCase() === data.name.toLowerCase()
      );
      if (isDuplicate) {
        setServerError("A department with this name already exists.");
        return;
      }
      await createDepartment(data.name);

      reset();
      onSuccess();
      handleClose();
    } catch (error) {
      console.error("Failed to create department:", error);
      setServerError("Failed to create department. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} maxWidth="xs" fullWidth onClose={(event, reason) => { if (reason === "backdropClick") return; handleClose(); }} >
      <DialogTitle  sx={{ color: theme.palette.primary.main }}>Create Department</DialogTitle>

      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
        {serverError && <Alert severity="error">{serverError}</Alert>}

        <CustomTextField
          label="Department Name"
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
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