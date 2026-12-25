import { clsx } from "clsx";
import type { ReactNode } from "react";
import styles from "./Tabs.module.css";

export interface TabItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  variant?: "underline" | "pills";
  className?: string;
  "aria-label"?: string;
}

export function Tabs({
  items,
  value,
  onChange,
  variant = "underline",
  className,
  "aria-label": ariaLabel,
}: TabsProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={clsx(
        styles.list,
        variant === "pills" && styles.pills,
        className
      )}>
      {items.map((item) => {
        const selected = item.value === value;
        const tabClass = clsx(
          styles.tab,
          variant === "pills" && styles.pill,
          selected &&
            (variant === "pills" ? styles.pillActive : styles.underlineActive)
        );
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={item.disabled}
            className={tabClass}
            onClick={() => onChange(item.value)}>
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
