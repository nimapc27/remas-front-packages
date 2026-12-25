import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, ReactNode } from "react";
import styles from "./CardsList.module.css";

const cardsListVariants = cva(styles.cardsList, {
  variants: {
    disabled: {
      false: "",
      true: styles.disabled,
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

const itemsVariants = cva(styles.items, {
  variants: {
    orientation: {
      vertical: styles.vertical,
      horizontal: styles.horizontal,
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export interface CardsListProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof cardsListVariants>,
    VariantProps<typeof itemsVariants> {
  title?: ReactNode;
  headerAction?: ReactNode;
  disabled?: boolean;
}

export function CardsList({
  orientation = "vertical",
  disabled = false,
  title,
  headerAction,
  children,
  className,
  ...rest
}: CardsListProps) {
  return (
    <div
      aria-disabled={disabled || undefined}
      className={cardsListVariants({ disabled, className })}
      {...rest}>
      {(title || headerAction) && (
        <div className={styles.header}>
          {title && <span className={styles.title}>{title}</span>}
          {headerAction}
        </div>
      )}
      <div className={itemsVariants({ orientation })}>{children}</div>
    </div>
  );
}
