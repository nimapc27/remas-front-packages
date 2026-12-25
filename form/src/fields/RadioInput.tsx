"use client";

import { Radio, type SelectorProps } from "@remas/ui";
import { type FieldValidator, useField } from "formik";

export interface RadioInputProps
  extends Omit<SelectorProps, "name" | "checked" | "defaultChecked" | "value"> {
  name: string;
  value: string;
  validate?: FieldValidator;
}

/**
 * Formik-connected wrapper around `@remas/ui`'s `Radio`.
 */
export function RadioInput({
  name,
  value,
  validate,
  onChange,
  onBlur,
  ...rest
}: RadioInputProps) {
  const [field] = useField<string>({
    name,
    type: "radio",
    value,
    validate,
  });

  return (
    <Radio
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
