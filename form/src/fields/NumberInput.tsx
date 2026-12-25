"use client";

import { TextField, type TextFieldProps } from "@remas/ui";
import { digitsArToEn, digitsFaToEn } from "@remas/utils";
import { type FieldValidator, useField } from "formik";
import { useEffect } from "react";
import { useIMask } from "react-imask";

export interface MaskedNumberProps {
  min?: number;
  max?: number;
  scale?: number;
  radix?: string;
  thousandsSeparator?: string;
  padFractionalZeros?: boolean;
  normalizeZeros?: boolean;
}

export interface NumberInputProps
  extends Omit<
    TextFieldProps,
    "name" | "value" | "defaultValue" | "error" | "onChange" | "ref"
  > {
  name: string;
  validate?: FieldValidator;
  textAlign?: React.CSSProperties["textAlign"];
  returnNumber?: boolean;
  maskedProps?: MaskedNumberProps;
}

/**
 * Formik-connected numeric input powered by `react-imask` and `@remas/ui`'s `TextField`.
 */
export function NumberInput({
  name,
  validate,
  textAlign,
  returnNumber = false,
  maskedProps,
  type = "text",
  inputMode = "decimal",
  style,
  onBlur,
  ...rest
}: NumberInputProps) {
  const [field, meta, helper] = useField<string | number>({ name, validate });
  const fieldError = meta.touched && meta.error ? meta.error : undefined;

  const { ref, maskRef, setValue, setUnmaskedValue } =
    useIMask<HTMLInputElement>(
      {
        mask: Number,
        radix: ".",
        thousandsSeparator: ",",
        prepare: (chars) => digitsFaToEn(digitsArToEn(chars)),
        ...maskedProps,
      },
      {
        onAccept: (_val, instance) => {
          const raw = instance.unmaskedValue;
          void helper.setValue(
            returnNumber ? (raw === "" ? "" : Number(raw)) : raw
          );
        },
      }
    );

  const fieldValue = field.value;
  useEffect(() => {
    const instance = maskRef.current;
    if (!instance) return;
    const nextStr =
      fieldValue !== undefined && fieldValue !== null ? String(fieldValue) : "";
    if (!nextStr) {
      if (instance.value !== "") setValue("");
      return;
    }
    if (instance.unmaskedValue !== nextStr) {
      setUnmaskedValue(nextStr);
    }
  }, [fieldValue, maskRef, setUnmaskedValue, setValue]);

  return (
    <TextField
      {...rest}
      ref={ref}
      name={field.name}
      type={type}
      inputMode={inputMode}
      error={fieldError}
      style={textAlign ? { textAlign, ...style } : style}
      onBlur={(e) => {
        field.onBlur(e);
        onBlur?.(e);
      }}
    />
  );
}
