import { ReactNode } from "react";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";

import { ThemeProvider as StyledThemeProvider } from "styled-components";

import { useThemeStore } from "@/stores/theme.store";

import { muiDarkTheme, muiLightTheme } from "@/themes/muiTheme";
import { styledDarkTheme, styledLightTheme } from "@/themes/styledTheme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useThemeStore((s) => s.mode);

  const muiTheme = mode === "dark" ? muiDarkTheme : muiLightTheme;
  const styledTheme = mode === "dark" ? styledDarkTheme : styledLightTheme;

  return (
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={styledTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );
}
