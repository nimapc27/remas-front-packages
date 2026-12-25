import { clsx } from "clsx";
import type { HTMLAttributes } from "react";
import styles from "./ChatBubble.module.css";

export interface ChatBubbleProps extends HTMLAttributes<HTMLDivElement> {
  sender?: "incoming" | "outgoing";
}

export function ChatBubble({
  sender = "incoming",
  className,
  ...rest
}: ChatBubbleProps) {
  return (
    <div className={clsx(styles.bubble, styles[sender], className)} {...rest} />
  );
}
