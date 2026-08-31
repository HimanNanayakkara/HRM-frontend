import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box } from "@mui/material";
import { AlertTriangle } from "lucide-react";
import type { Employee } from "../../../types/employee";
import { useTheme } from "@mui/material";


interface DeleteEmployeeDialogProps {
    open: boolean;
    employee: Employee | null;
    onConfirm: () => Promise<void>;
    onCancel: () => void;
    loading?: boolean;
}

export default function DeleteEmployeeDialog({
    open,
    employee,
    onConfirm,
    onCancel,
    loading = false,
}: DeleteEmployeeDialogProps) {
    const theme = useTheme();
    return (
        <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ pb: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <AlertTriangle size={24} color="#D32F2F" />
                    <Typography variant="h6" sx={{ color: theme.palette.primary.main }}>Delete Employee</Typography>
                </Box>
            </DialogTitle>

            <DialogContent sx={{ pt: 2 }}>
                <Typography variant="body2" sx={{ mb: 2 }}>
                    Are you sure you want to delete{" "}
                    <strong>
                        {employee?.firstName} {employee?.lastName}
                    </strong>
                    ? 
                </Typography>

                
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 1 }}>
                <Button onClick={onCancel} disabled={loading}>
                    Cancel
                </Button>

                <Button
                    onClick={onConfirm}
                    variant="contained"
                    sx={{
                        backgroundColor: "#D32F2F",
                        "&:hover": { backgroundColor: "#B71C1C" },
                    }}
                    disabled={loading}
                >
                    {loading ? "Deleting..." : "Delete"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}