"use client";

import { Dropdown, type DropdownProps } from "@remas/ui";
import { type FieldValidator, useField } from "formik";

export interface DropdownInputProps
  extends Omit<DropdownProps, "name" | "value" | "defaultValue"> {
  name: string;
  validate?: FieldValidator;
}

/**
 * Formik-connected wrapper around `@remas/ui`'s `Dropdown`.
 */
export function DropdownInput({
  name,
  validate,
  error,
  onChange,
  onBlur,
  ...rest
}: DropdownInputProps) {
  const [field, meta] = useField<string>({ name, validate });
  const fieldError = meta.touched && meta.error ? meta.error : undefined;

  return (
    <Dropdown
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
