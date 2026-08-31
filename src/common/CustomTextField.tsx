import { TextField, type TextFieldProps } from "@mui/material";

export default function CustomTextField(props: TextFieldProps) {
    return (
        <TextField
            {...props}
            fullWidth
            slotProps={{
                input: {
                    type: props.type,  
                },
                ...props.slotProps,
            }}
            sx={{
                "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    backgroundColor: "#FFFFFF",

                    "&:hover fieldset": {
                        borderColor: "#197BBD",
                    },

                    "&.Mui-focused fieldset": {
                        borderColor: "#197BBD",
                        borderWidth: 2,
                    },
                },

                "& .MuiInputLabel-root.Mui-focused": {
                    color: "#197BBD",
                },

                ...props.sx,
            }}
        />
    );
}