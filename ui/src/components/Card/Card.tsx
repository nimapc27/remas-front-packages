import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, Ref } from "react";
import styles from "./Card.module.css";

const cardVariants = cva(styles.card, {
  variants: {
    variant: {
      outlined: "",
      flat: styles.flat,
      elevated: styles.elevated,
    },
    compact: {
      true: styles.compact,
    },
  },
  defaultVariants: {
    variant: "outlined",
  },
});

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  ref?: Ref<HTMLDivElement>;
}

export function Card({ variant, compact, className, ...rest }: CardProps) {
  return (
    <div className={cardVariants({ variant, compact, className })} {...rest} />
  );
}
