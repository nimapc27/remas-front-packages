import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Alert.module.css";

const alertVariants = cva(styles.alert, {
  variants: {
    variant: {
      info: styles.info,
      success: styles.success,
      warning: styles.warning,
      error: styles.error,
    },
  },
  defaultVariants: {
    variant: "info",
  },
});

export interface AlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  title?: ReactNode;
  onClose?: () => void;
}

export function Alert({
  variant,
  title,
  onClose,
  children,
  className,
  ...rest
}: AlertProps) {
  return (
    <div
      role="alert"
      className={alertVariants({ variant, className })}
      {...rest}>
      <div className={styles.content}>
        {title && <strong className={styles.title}>{title}</strong>}
        {children}
      </div>
      {onClose && (
        <button
          type="button"
          className={styles.close}
          aria-label="بستن اعلان"
          onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}
