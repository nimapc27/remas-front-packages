"use client";

import { TextField, type TextFieldProps } from "@remas/ui";
import { type FieldValidator, useField } from "formik";

export interface TextInputProps
  extends Omit<TextFieldProps, "name" | "value" | "defaultValue" | "error"> {
  name: string;
  validate?: FieldValidator;
}

/**
 * Formik-connected wrapper around `@remas/ui`'s `TextField`.
 */
export function TextInput({
  name,
  validate,
  onChange,
  onBlur,
  ...rest
}: TextInputProps) {
  const [field, meta] = useField<string>({ name, validate });
  const fieldError = meta.touched && meta.error ? meta.error : undefined;

  return (
    <TextField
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
