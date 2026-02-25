import { ReactNode } from "react";

import { TextField, InputAdornment, TextFieldProps } from "@mui/material";

interface InputProps extends Omit<TextFieldProps, "onChange"> {
  value: string;
  onChangeValue?: (value: string) => void;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function InputCustom({
  value,
  onChangeValue,
  leftIcon,
  rightIcon,
  ...props
}: InputProps) {
  return (
    <TextField
      {...props}
      value={value}
      onChange={(e) => onChangeValue?.(e.target.value)}
      InputProps={{
        startAdornment: leftIcon && (
          <InputAdornment position="start">{leftIcon}</InputAdornment>
        ),
        endAdornment: rightIcon && (
          <InputAdornment position="end">{rightIcon}</InputAdornment>
        ),
      }}
      fullWidth
    />
  );
}
