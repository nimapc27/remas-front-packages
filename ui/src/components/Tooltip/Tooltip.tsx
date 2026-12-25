import { clsx } from "clsx";
import { type ReactNode, useId } from "react";
import styles from "./Tooltip.module.css";

export interface TooltipProps {
  content: ReactNode;
  placement?: "top" | "bottom" | "start" | "end";
  children: ReactNode;
  className?: string;
}

export function Tooltip({
  content,
  placement = "top",
  children,
  className,
}: TooltipProps) {
  const id = useId();
  return (
    <span className={clsx(styles.wrapper, className)} aria-describedby={id}>
      {children}
      <span
        id={id}
        role="tooltip"
        className={`${styles.bubble} ${styles[placement]}`}>
        {content}
      </span>
    </span>
  );
}
