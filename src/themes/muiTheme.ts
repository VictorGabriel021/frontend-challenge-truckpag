import { createTheme } from "@mui/material/styles";

import { darkTheme, lightTheme } from "./themesColors";

export const muiDarkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: darkTheme.colors.primary },
    secondary: { main: darkTheme.colors.secondary },
    background: {
      default: darkTheme.colors.background,
      paper: darkTheme.colors.surface,
    },
    text: {
      primary: darkTheme.colors.text,
      secondary: darkTheme.colors.textMuted,
    },
  },
});

export const muiLightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: lightTheme.colors.primary },
    secondary: { main: lightTheme.colors.secondary },
    background: {
      default: lightTheme.colors.background,
      paper: lightTheme.colors.surface,
    },
    text: {
      primary: lightTheme.colors.text,
      secondary: lightTheme.colors.textMuted,
    },
  },
});
