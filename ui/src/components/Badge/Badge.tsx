import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import styles from "./Badge.module.css";

const badgeVariants = cva(styles.badge, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      success: styles.success,
      error: styles.error,
    },
    dot: {
      true: styles.dot,
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  count?: number;
  max?: number;
}

export function Badge({
  variant,
  dot,
  count,
  max = 99,
  className,
  children,
  ...rest
}: BadgeProps) {
  const content = dot
    ? null
    : count !== undefined
      ? count > max
        ? `${max}+`
        : count
      : children;

  return (
    <span
      className={badgeVariants({ variant, dot, className })}
      aria-hidden={dot || undefined}
      {...rest}>
      {content}
    </span>
  );
}
