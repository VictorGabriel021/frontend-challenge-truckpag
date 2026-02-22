import { Select, MenuItem, SelectProps } from "@mui/material";

export interface Option {
  label: string;
  value: string;
}

interface Props extends Omit<
  SelectProps<string>,
  "onChange" | "value" | "variant"
> {
  variant?: "outlined";
  value: string;
  options: Option[];
  onChangeValue: (value: string) => void;
}

export function SelectCustom({
  value,
  options,
  onChangeValue,
  ...props
}: Props) {
  return (
    <Select
      {...props}
      value={value}
      onChange={(e) => onChangeValue(e.target.value as string)}
      style={{ minWidth: 200 }}
    >
      {options.map((opt) => (
        <MenuItem key={opt.value} value={opt.value}>
          {opt.label}
        </MenuItem>
      ))}
    </Select>
  );
}
