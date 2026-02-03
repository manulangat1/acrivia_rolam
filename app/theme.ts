import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({
  cssVariables: true,
  typography: {
    fontFamily: [
      "Roboto",
      "Inter",
      "ui-sans-serif",
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "Arial",
      "sans-serif",
    ].join(","),
  },
  shape: {
    borderRadius: 12,
  },
});

