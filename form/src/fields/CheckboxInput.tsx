"use client";

import { Checkbox, type SelectorProps } from "@remas/ui";
import { type FieldValidator, useField } from "formik";

export interface CheckboxInputProps
  extends Omit<SelectorProps, "name" | "checked" | "defaultChecked" | "value"> {
  name: string;
  value?: string;
  validate?: FieldValidator;
}

/**
 * Formik-connected wrapper around `@remas/ui`'s `Checkbox`.
 */
export function CheckboxInput({
  name,
  value,
  validate,
  onChange,
  onBlur,
  ...rest
}: CheckboxInputProps) {
  const [field] = useField<boolean | string[]>({
    name,
    type: "checkbox",
    value,
    validate,
  });

  return (
    <Checkbox
      {...rest}
      name={field.name}
      value={value}
      checked={Boolean(field.checked)}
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
