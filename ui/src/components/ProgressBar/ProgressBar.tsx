import { cva, type VariantProps } from "class-variance-authority";
import type { CSSProperties, HTMLAttributes } from "react";
import styles from "./ProgressBar.module.css";

const progressBarVariants = cva(styles.track, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      success: styles.success,
      error: styles.error,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export interface ProgressBarProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressBarVariants> {
  value: number;
  max?: number;
}

export function ProgressBar({
  value,
  max = 100,
  variant,
  size,
  className,
  style,
  ...rest
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(safeMax, Math.max(0, value));
  const percent = (clamped / safeMax) * 100;

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      className={progressBarVariants({ variant, size, className })}
      style={{ ...style, "--rm-progress": `${percent}%` } as CSSProperties}
      {...rest}
    />
  );
}
