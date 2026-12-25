"use client";

import { Slider, type SliderProps } from "@remas/ui";
import { type FieldValidator, useField } from "formik";

export interface SliderInputProps
  extends Omit<SliderProps, "name" | "value" | "defaultValue"> {
  name: string;
  validate?: FieldValidator;
}

/**
 * Formik-connected wrapper around `@remas/ui`'s `Slider`.
 */
export function SliderInput({
  name,
  validate,
  onChange,
  onBlur,
  ...rest
}: SliderInputProps) {
  const [field, , helpers] = useField<number>({ name, validate });

  return (
    <Slider
      {...rest}
      name={field.name}
      value={field.value ?? 0}
      onChange={(e) => {
        helpers.setValue(Number(e.target.value));
        onChange?.(e);
      }}
      onBlur={(e) => {
        field.onBlur(e);
        onBlur?.(e);
      }}
    />
  );
}
