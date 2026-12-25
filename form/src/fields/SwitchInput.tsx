"use client";

import { type SelectorProps, Switch } from "@remas/ui";
import { type FieldValidator, useField } from "formik";

export interface SwitchInputProps
  extends Omit<SelectorProps, "name" | "checked" | "defaultChecked" | "value"> {
  name: string;
  validate?: FieldValidator;
}

/**
 * Formik-connected wrapper around `@remas/ui`'s `Switch`.
 */
export function SwitchInput({
  name,
  validate,
  onChange,
  onBlur,
  ...rest
}: SwitchInputProps) {
  const [field] = useField<boolean>({
    name,
    type: "checkbox",
    validate,
  });

  return (
    <Switch
      {...rest}
      name={field.name}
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
