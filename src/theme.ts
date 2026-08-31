import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#197BBD",
      dark: "#125E8A",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#204B57",
      contrastText: "#FFFFFF",
    },

    background: {
      default: "#F5F7F9",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#172B35",
      secondary: "#64748B",
    },

    success: {
      main: "#16A34A",
    },

    warning: {
      main: "#F59E0B",
    },

    error: {
      main: "#DC2626",
    },

    divider: "#E2E8F0",
  },

  shape: {
    borderRadius: 12,
  },

  typography: {
    fontFamily: "'Poppins', sans-serif",

    h1: {
      fontWeight: 700,
    },

    h2: {
      fontWeight: 700,
    },

    h3: {
      fontWeight: 600,
    },

    h4: {
      fontWeight: 600,
    },

    h5: {
      fontWeight: 600,
    },

    h6: {
      fontWeight: 600,
    },

    button: {
      fontWeight: 600,
      textTransform: "none",
    },
  },
});