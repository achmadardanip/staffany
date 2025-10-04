import { createTheme } from "@mui/material/styles";
import { colors } from "./colors";

declare module "@mui/material/styles" {
  interface Theme {
    customColors: typeof colors;
  }
  interface ThemeOptions {
    customColors?: typeof colors;
  }
}

export const staffanyTheme = createTheme({
  palette: {
    primary: {
      main: colors.turquoise,
    },
    secondary: {
      main: colors.darkGrey,
    },
    error: {
      main: colors.error,
    },
    warning: {
      main: colors.warning,
    },
    info: {
      main: colors.info,
    },
    success: {
      main: colors.success,
    },
    background: {
      default: colors.grey,
      paper: colors.white,
    },
  },
  customColors: colors,
  typography: {
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
        },
      },
    },
  },
});
