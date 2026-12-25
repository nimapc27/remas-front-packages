import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, ReactNode } from "react";
import styles from "./InfoBar.module.css";

const infoBarVariants = cva(styles.infoBar, {
  variants: {
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
    project: {
      remas: styles.remas,
      meltedGold: styles.meltedGold,
    },
    color: {
      lightGold: styles.lightGold,
      lightGreen: styles.lightGreen,
      gold: styles.gold,
      green: styles.green,
    },
  },
  defaultVariants: {
    size: "md",
    project: "remas",
    color: "lightGold",
  },
});

export interface InfoBarProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "color" | "prefix">,
    VariantProps<typeof infoBarVariants> {
  title?: ReactNode;
  prefix?: ReactNode;
  icon?: ReactNode;
  onClose?: () => void;
}

export function InfoBar({
  size,
  project,
  color,
  title,
  prefix,
  icon,
  onClose,
  children,
  className,
  ...rest
}: InfoBarProps) {
  return (
    <div
      role="status"
      className={infoBarVariants({ size, project, color, className })}
      {...rest}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <div className={styles.content}>
        {title && <strong className={styles.title}>{title}</strong>}
        <div className={styles.body}>
          {prefix && <span className={styles.prefix}>{prefix}</span>}
          {children}
        </div>
      </div>
      {onClose && (
        <button
          type="button"
          className={styles.close}
          aria-label="بستن"
          onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}
