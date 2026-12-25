import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import styles from "./Tag.module.css";

const tagVariants = cva(styles.tag, {
  variants: {
    variant: {
      neutral: styles.neutral,
      primary: styles.primary,
      secondary: styles.secondary,
      success: styles.success,
      error: styles.error,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
    },
  },
  defaultVariants: {
    variant: "neutral",
    size: "md",
  },
});

export interface TagProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {}

export function Tag({ variant, size, className, ...rest }: TagProps) {
  return (
    <span className={tagVariants({ variant, size, className })} {...rest} />
  );
}
