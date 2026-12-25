import { TextField, type TextFieldProps } from "../TextField";

export interface SearchBarProps extends TextFieldProps {}

export function SearchBar({
  placeholder = "جستجو...",
  "aria-label": ariaLabel = "جستجو",
  ...rest
}: SearchBarProps) {
  return (
    <TextField
      type="search"
      placeholder={placeholder}
      aria-label={ariaLabel}
      {...rest}
    />
  );
}
