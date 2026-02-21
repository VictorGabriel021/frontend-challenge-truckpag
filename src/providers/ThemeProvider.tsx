import { ReactNode } from "react";

import { muiDarkTheme } from "@/themes/muiTheme";
import { styledDarkTheme } from "@/themes/styledTheme";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";

interface Props {
  children: ReactNode;
}

export function ThemeProvider({ children }: Props) {
  return (
    <MuiThemeProvider theme={muiDarkTheme}>
      <StyledThemeProvider theme={styledDarkTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );
}
