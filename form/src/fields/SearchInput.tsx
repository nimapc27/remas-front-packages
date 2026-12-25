"use client";

import { SearchBar, type SearchBarProps } from "@remas/ui";
import { type FieldValidator, useField } from "formik";

export interface SearchInputProps
  extends Omit<SearchBarProps, "name" | "value" | "defaultValue"> {
  name: string;
  validate?: FieldValidator;
}

/**
 * Formik-connected wrapper around `@remas/ui`'s `SearchBar`.
 */
export function SearchInput({
  name,
  validate,
  error,
  onChange,
  onBlur,
  ...rest
}: SearchInputProps) {
  const [field, meta] = useField<string>({ name, validate });
  const fieldError = meta.touched && meta.error ? meta.error : undefined;

  return (
    <SearchBar
      {...rest}
      {...field}
      value={field.value ?? ""}
      error={fieldError}
      onChange={(e) => {
        field.onChange(e);
        onChange?.(e);
      }}
      onBlur={(e) => {
        field.onBlur(e);
        onBlur?.(e);
      }}
    />
  );
}
