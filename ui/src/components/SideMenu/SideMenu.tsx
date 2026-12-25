import { clsx } from "clsx";
import type { ComponentType, ReactNode } from "react";
import styles from "./SideMenu.module.css";

export interface SideMenuItem {
  id: string;
  label: ReactNode;
  href: string;
  active?: boolean;
  icon?: ReactNode;
  badge?: number | string;
}

export interface SideMenuLinkProps {
  href: string;
  className?: string;
  children?: ReactNode;
  "aria-current"?: "page";
}

export interface SideMenuProps {
  items: SideMenuItem[];
  variant?: "card" | "flush";
  linkComponent?: ComponentType<SideMenuLinkProps>;
  footer?: ReactNode;
  className?: string;
}

export function SideMenu({
  items,
  variant = "card",
  linkComponent: LinkComponent,
  footer,
  className,
}: SideMenuProps) {
  return (
    <nav
      aria-label="منوی کناری"
      className={clsx(
        styles.nav,
        variant === "flush" && styles.flush,
        className
      )}>
      <div className={styles.list}>
        {items.map((item) => {
          const itemClassName = clsx(styles.item, item.active && styles.active);
          const content = (
            <>
              {item.icon ? (
                <span className={styles.iconWrap}>
                  {item.icon}
                  {item.badge !== undefined && item.badge !== 0 ? (
                    <span className={styles.badge}>{item.badge}</span>
                  ) : null}
                </span>
              ) : null}
              <span>{item.label}</span>
              {!item.icon && item.badge !== undefined && item.badge !== 0 ? (
                <span className={styles.inlineBadge}>{item.badge}</span>
              ) : null}
            </>
          );

          return LinkComponent ? (
            <LinkComponent
              key={item.id}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={itemClassName}>
              {content}
            </LinkComponent>
          ) : (
            <a
              key={item.id}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={itemClassName}>
              {content}
            </a>
          );
        })}
      </div>
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </nav>
  );
}
