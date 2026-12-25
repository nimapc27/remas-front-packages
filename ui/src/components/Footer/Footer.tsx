import { clsx } from "clsx";
import type { HTMLAttributes } from "react";
import styles from "./Footer.module.css";

export interface FooterProps extends HTMLAttributes<HTMLElement> {}

export function Footer({ className, ...rest }: FooterProps) {
  return <footer className={clsx(styles.footer, className)} {...rest} />;
}
