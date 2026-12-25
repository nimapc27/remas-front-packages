import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import styles from "./Spinner.module.css";

const spinnerVariants = cva(styles.spinner, {
  variants: {
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      neutral: styles.neutral,
      onColor: styles.onColor,
    },
  },
  defaultVariants: {
    size: "md",
    variant: "primary",
  },
});

export interface SpinnerProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof spinnerVariants> {
  label?: string;
}

export function Spinner({
  size,
  variant,
  label = "در حال بارگذاری",
  className,
  ...rest
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={spinnerVariants({ size, variant, className })}
      {...rest}
    />
  );
}
