import React from "react";

import { TransitionProps } from "@mui/material/transitions";
import { Dialog, Slide } from "@mui/material";

interface RootProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export function Root({ open, onClose, children }: RootProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      keepMounted
      slots={{ transition: Transition }}
    >
      {children}
    </Dialog>
  );
}
