import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";
import {
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  useId,
} from "react";
import styles from "./TextField.module.css";

const textFieldControlVariants = cva(styles.control, {
  variants: {
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
    invalid: {
      true: styles.invalid,
    },
    disabled: {
      true: styles.disabled,
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    Omit<
      VariantProps<typeof textFieldControlVariants>,
      "invalid" | "disabled"
    > {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  fullWidth?: boolean;
  ref?: Ref<HTMLInputElement>;
}

export function TextField({
  id,
  label,
  helperText,
  error,
  rightIcon,
  leftIcon,
  size = "md",
  disabled,
  fullWidth,
  className,
  ref,
  ...rest
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = helperText || error ? `${inputId}-message` : undefined;
  const isInvalid = Boolean(error);

  return (
    <div
      className={clsx(styles.root, fullWidth && styles.fullWidth, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <div
        className={textFieldControlVariants({
          size,
          invalid: isInvalid,
          disabled,
        })}>
        {rightIcon}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          aria-describedby={messageId}
          className={styles.input}
          {...rest}
        />
        {leftIcon}
      </div>
      {(error || helperText) && (
        <span
          id={messageId}
          className={clsx(styles.helper, isInvalid && styles.errorText)}>
          {error ?? helperText}
        </span>
      )}
    </div>
  );
}
