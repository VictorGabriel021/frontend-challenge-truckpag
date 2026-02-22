import {
  Checkbox,
  FormControlLabel,
  FormControlLabelProps,
} from "@mui/material";

interface CheckboxLabelProps extends Omit<
  FormControlLabelProps,
  "control" | "onChange"
> {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function CheckboxLabel({
  checked,
  onChange,
  sx,
  ...props
}: CheckboxLabelProps) {
  return (
    <FormControlLabel
      {...props}
      sx={{
        color: "text.primary",
        "& .MuiFormControlLabel-label": {
          fontWeight: 500,
        },
        ...sx,
      }}
      control={
        <Checkbox
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
      }
    />
  );
}
