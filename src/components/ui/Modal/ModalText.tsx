import { DialogContentText } from "@mui/material";

export function Text({ children }: { children: React.ReactNode }) {
  return <DialogContentText>{children}</DialogContentText>;
}
