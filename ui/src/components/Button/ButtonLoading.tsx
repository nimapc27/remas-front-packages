import { clsx } from "clsx";
import type { CSSProperties } from "react";
import { Button, type ButtonProps } from "./Button";
import styles from "./ButtonLoading.module.css";

export interface ButtonLoadingProps extends ButtonProps {
  loading?: boolean;
  /** Optional progress percentage (0-100) for Figma loading states (frame 2768:4425). */
  progress?: number;
}

export function ButtonLoading({
  children,
  className,
  style,
  loading = false,
  progress,
  disabled = false,
  iconOnly,
  rightIcon,
  leftIcon,
  ...rest
}: ButtonLoadingProps) {
  const clampedProgress =
    typeof progress === "number"
      ? Math.min(100, Math.max(0, progress))
      : undefined;

  const classes = clsx(
    loading && styles.loading,
    loading && clampedProgress !== undefined && styles.hasProgress,
    className
  );

  const mergedStyle =
    loading && clampedProgress !== undefined
      ? ({
          ...style,
          "--rm-progress": `${clampedProgress}%`,
        } as CSSProperties)
      : style;

  return (
    <Button
      className={classes || undefined}
      style={mergedStyle}
      disabled={disabled}
      iconOnly={iconOnly}
      aria-busy={loading || undefined}
      aria-disabled={disabled || loading || undefined}
      data-loading={loading ? "true" : undefined}
      rightIcon={loading ? undefined : rightIcon}
      leftIcon={loading ? undefined : leftIcon}
      {...rest}>
      {loading && <span aria-hidden="true" className={styles.spinner} />}
      {!(loading && iconOnly) && children}
    </Button>
  );
}
