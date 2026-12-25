import { clsx } from "clsx";
import type { ReactNode } from "react";
import styles from "./List.module.css";

export interface ListItemData {
  id: string;
  content: ReactNode;
  trailing?: ReactNode;
}

export interface ListProps {
  items: ListItemData[];
  className?: string;
}

export function List({ items, className }: ListProps) {
  return (
    <ul className={clsx(styles.list, className)}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          {item.content}
          {item.trailing}
        </li>
      ))}
    </ul>
  );
}
