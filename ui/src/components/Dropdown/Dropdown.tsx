import { ArrowDown2 } from "@remas/icons";
import { clsx } from "clsx";
import { type ReactNode, type SelectHTMLAttributes, useId } from "react";
import styles from "./Dropdown.module.css";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: ReactNode;
  options: DropdownOption[];
  placeholder?: string;
  error?: ReactNode;
  corner?: "angle" | "round";
}

export function Dropdown({
  id,
  label,
  options,
  placeholder,
  error,
  corner = "angle",
  className,
  ...rest
}: DropdownProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className={clsx(styles.root, className)}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.selectWrap}>
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          className={clsx(
            styles.select,
            corner === "round" && styles.round,
            error && styles.invalid
          )}
          {...rest}>
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <ArrowDown2
          size={20}
          aria-hidden="true"
          className={clsx(
            styles.chevron,
            rest.disabled && styles.chevronDisabled
          )}
        />
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
