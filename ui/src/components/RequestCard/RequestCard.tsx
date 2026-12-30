import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import styles from "./RequestCard.module.css";

const titleVariants = cva(styles.title, {
  variants: {
    tone: {
      success: styles.toneSuccess,
      error: styles.toneError,
      normal: styles.toneNormal,
    },
  },
  defaultVariants: {
    tone: "success",
  },
});

export interface RequestCardRow {
  key?: string;
  label: ReactNode;
  value: ReactNode;
  unit?: ReactNode;
}

export interface RequestCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof titleVariants> {
  title: ReactNode;
  status?: ReactNode;
  rows: RequestCardRow[];
  headerAction?: ReactNode;
  onMenuClick?: MouseEventHandler<HTMLButtonElement>;
  menuAriaLabel?: string;
}

/**
 * Request summary card matching Figma `Cards / Request`.
 */
export function RequestCard({
  title,
  tone,
  status,
  rows,
  headerAction,
  onMenuClick,
  menuAriaLabel = "گزینه‌های بیشتر",
  className,
  ...rest
}: RequestCardProps) {
  return (
    <div className={clsx(styles.card, className)} {...rest}>
      <div className={styles.header}>
        <div className={styles.headerStart}>
          <span className={titleVariants({ tone })}>{title}</span>
          {status}
        </div>
        {headerAction ??
          (onMenuClick ? (
            <button
              type="button"
              className={styles.menuButton}
              aria-label={menuAriaLabel}
              onClick={onMenuClick}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                aria-hidden="true">
                <circle cx="12" cy="6" r="2" fill="currentColor" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <circle cx="12" cy="18" r="2" fill="currentColor" />
              </svg>
            </button>
          ) : null)}
      </div>
      <dl className={styles.rows}>
        {rows.map((row, index) => (
          <div key={row.key ?? index} className={styles.row}>
            <dt className={styles.rowLabel}>{row.label}</dt>
            <dd className={styles.rowValueGroup}>
              <span className={styles.rowValue}>{row.value}</span>
              {row.unit ? (
                <span className={styles.rowUnit}>{row.unit}</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
