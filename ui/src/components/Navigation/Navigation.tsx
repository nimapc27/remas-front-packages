import { clsx } from "clsx";
import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Navigation.module.css";

export interface AppBarProps extends HTMLAttributes<HTMLElement> {}

export function AppBar({ className, ...rest }: AppBarProps) {
  return <header className={clsx(styles.appBar, className)} {...rest} />;
}

export interface BottomNavItem {
  id: string;
  label: ReactNode;
  href: string;
  active?: boolean;
}

export interface BottomNavProps {
  items: BottomNavItem[];
  className?: string;
}

export function BottomNav({ items, className }: BottomNavProps) {
  return (
    <nav
      aria-label="ناوبری پایین"
      className={clsx(styles.bottomNav, className)}>
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className={clsx(styles.navItem, item.active && styles.active)}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
