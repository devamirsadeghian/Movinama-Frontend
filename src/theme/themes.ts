import { createTheme } from "@mui/material/styles";
import { faIR } from "@mui/material/locale";

const themes = createTheme(
    {
        direction: "rtl",

        typography: {
            fontFamily: "Tahoma, sans-serif",
        },


        palette: {
            mode: "light",

            primary: {
                main: "#1976d2",
                light: "#42a5f5",
                dark: "#1565c0",
                contrastText: "#ffffff",
            },

            secondary: {
                main: "#ff6a3d",
                light: "#ff8a65",
                dark: "#e64a19",
                contrastText: "#ffffff",
            },

            background: {
                default: "#f5f5f5",
                paper: "#ffffff",
            },

            text: {
                primary: "#212121",
                secondary: "#757575",
            },

            error: {
                main: "#d32f2f",
            },

            success: {
                main: "#2e7d32",
            },
        },
    },
    faIR
);

export default themes;
