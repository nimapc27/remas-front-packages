import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import styles from "./Chip.module.css";

const chipVariants = cva(styles.chip, {
  variants: {
    variant: {
      outlined: styles.outlined,
      filled: styles.filled,
      secondary: styles.secondary,
    },
    size: {
      sm: styles.sm,
      lg: styles.lg,
    },
    selected: {
      true: styles.selected,
    },
  },
  defaultVariants: {
    variant: "outlined",
    size: "sm",
  },
});

export interface ChipProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof chipVariants> {}

export function Chip({
  variant,
  size,
  selected,
  className,
  type = "button",
  ...rest
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected || undefined}
      className={chipVariants({ variant, size, selected, className })}
      {...rest}
    />
  );
}
