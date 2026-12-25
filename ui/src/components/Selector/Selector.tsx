import { clsx } from "clsx";
import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./Selector.module.css";

export interface SelectorProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
}

export function Checkbox({ label, className, ...rest }: SelectorProps) {
  return (
    <label className={clsx(styles.label, className)}>
      <input type="checkbox" className={styles.input} {...rest} />
      {label}
    </label>
  );
}

export function Radio({ label, className, ...rest }: SelectorProps) {
  return (
    <label className={clsx(styles.label, className)}>
      <input type="radio" className={styles.input} {...rest} />
      {label}
    </label>
  );
}

export function Switch({ label, className, ...rest }: SelectorProps) {
  return (
    <label className={clsx(styles.label, className)}>
      <input
        type="checkbox"
        role="switch"
        aria-checked={rest.checked}
        className={styles.switch}
        {...rest}
      />
      {label}
    </label>
  );
}
