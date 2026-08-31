import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Alert, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomTextField from "../../../common/CustomTextField";
import { updateDepartment } from "../../../service/departmentService";
import type { Department } from "../../../types/department";

interface EditDepartmentModalProps {
  open: boolean;
  department: Department | null;
  onClose: () => void;
  onSuccess: () => void;
}

const validationSchema = yup.object({
  name: yup.string().required("Department name is required"),
});

interface DepartmentFormData {
  name: string;
}

export default function EditDepartmentModal({
  open,
  department,
  onClose,
  onSuccess,
}: EditDepartmentModalProps) {
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const theme= useTheme();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<DepartmentFormData>({
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    if (department && open) {
      setValue("name", department.name);
    }
  }, [department, open, setValue]);

  const handleClose = () => {
    reset();
    setServerError("");
    onClose();
  };

  const onSubmit = async (data: DepartmentFormData) => {
    if (!department) return;

    try {
      setServerError("");
      setLoading(true);

      await updateDepartment(department.id, data.name);

      reset();
      onSuccess();
      handleClose();
    } catch (error) {
      console.error("Failed to update department:", error);
      setServerError("Failed to update department. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={(event, reason) => { if (reason === "backdropClick") return; handleClose(); }} maxWidth="xs" fullWidth >
      <DialogTitle  sx={{ color: theme.palette.primary.main }}>Edit Department</DialogTitle>

      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 ,}}>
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
          {loading ? "Updating..." : "Edit"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}