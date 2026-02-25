import { ReactNode } from "react";

import { useTheme } from "styled-components";

import { Button } from "@mui/material";

type ButtonColor = "primary" | "secondary" | "danger" | "warning" | "info";

interface ButtonProps {
  color?: ButtonColor;
  variant?: "text" | "outlined" | "contained";
  children: ReactNode;
  onClick?: () => void;
}

export function Root({
  color = "primary",
  variant = "contained",
  children,
  ...props
}: ButtonProps) {
  const theme = useTheme();
  const bg = theme.colors[color];

  return (
    <Button
      variant={variant}
      sx={{
        backgroundColor: variant === "contained" ? bg : "transparent",
        color: variant === "contained" ? "#fff" : bg,
        borderColor: bg,
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
