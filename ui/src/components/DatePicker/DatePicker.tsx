import { TextField, type TextFieldProps } from "../TextField";

export interface DatePickerProps extends Omit<TextFieldProps, "type"> {
  mode?: "date" | "time" | "datetime-local";
}

export function DatePicker({ mode = "date", ...rest }: DatePickerProps) {
  return <TextField type={mode} {...rest} />;
}
