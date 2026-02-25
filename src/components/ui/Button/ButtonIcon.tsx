import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
}

export function Icon({ children }: ButtonProps) {
  return <span style={{ display: "flex" }}>{children}</span>;
}
