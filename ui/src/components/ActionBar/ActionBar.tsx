import { clsx } from "clsx";
import type { HTMLAttributes } from "react";
import styles from "./ActionBar.module.css";

export interface ActionBarProps extends HTMLAttributes<HTMLDivElement> {}

export function ActionBar({ className, ...rest }: ActionBarProps) {
  return <div className={clsx(styles.bar, className)} {...rest} />;
}
