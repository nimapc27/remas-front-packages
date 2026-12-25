import { clsx } from "clsx";
import type { ReactNode } from "react";
import styles from "./Menu.module.css";

export interface MenuItem {
  id: string;
  label: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  danger?: boolean;
}

export interface MenuProps {
  items: MenuItem[];
  className?: string;
}

export function Menu({ items, className }: MenuProps) {
  return (
    <div role="menu" className={clsx(styles.menu, className)}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="menuitem"
          disabled={item.disabled}
          onClick={item.onSelect}
          className={clsx(styles.item, item.danger && styles.danger)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}
