"use client";

import { DatePicker, type DatePickerProps } from "@remas/ui";
import { type FieldValidator, useField } from "formik";

export interface DateInputProps
  extends Omit<DatePickerProps, "name" | "value" | "defaultValue"> {
  name: string;
  validate?: FieldValidator;
}

/**
 * Formik-connected wrapper around `@remas/ui`'s `DatePicker`.
 */
export function DateInput({
  name,
  validate,
  error,
  onChange,
  onBlur,
  ...rest
}: DateInputProps) {
  const [field, meta] = useField<string>({ name, validate });
  const fieldError = meta.touched && meta.error ? meta.error : undefined;

  return (
    <DatePicker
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
