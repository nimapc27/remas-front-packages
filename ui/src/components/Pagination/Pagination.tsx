import { ArrowLeft2, ArrowRight2 } from "@remas/icons";
import { clsx } from "clsx";
import type { ElementType } from "react";
import styles from "./Pagination.module.css";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange?: (page: number) => void;
  getPageHref?: (page: number) => string;
  linkComponent?: ElementType;
  className?: string;
}

type PaginationItem = number | "ellipsis-start" | "ellipsis-end";

function getPaginationItems(
  currentPage: number,
  totalPages: number
): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 3) {
    return [1, 2, 3, 4, "ellipsis-end", totalPages];
  }
  if (currentPage >= totalPages - 2) {
    return [
      1,
      "ellipsis-start",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }
  return [
    1,
    "ellipsis-start",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-end",
    totalPages,
  ];
}

export function Pagination({
  page,
  totalPages,
  onChange,
  getPageHref,
  linkComponent = "a",
  className,
}: PaginationProps) {
  if (totalPages <= 0) return null;

  const currentPage = Math.min(Math.max(1, page), totalPages);
  const items = getPaginationItems(currentPage, totalPages);
  const LinkComponent = linkComponent;

  const renderControl = (
    key: string | number,
    targetPage: number,
    itemClassName: string,
    content: React.ReactNode,
    ariaLabel?: string,
    ariaCurrent?: "page"
  ) => {
    if (getPageHref) {
      return (
        <LinkComponent
          key={key}
          href={getPageHref(targetPage)}
          aria-label={ariaLabel}
          aria-current={ariaCurrent}
          className={itemClassName}
          onClick={onChange ? () => onChange(targetPage) : undefined}>
          {content}
        </LinkComponent>
      );
    }
    return (
      <button
        key={key}
        type="button"
        aria-label={ariaLabel}
        aria-current={ariaCurrent}
        className={itemClassName}
        onClick={() => onChange?.(targetPage)}>
        {content}
      </button>
    );
  };

  return (
    <nav aria-label="صفحه‌بندی" className={clsx(styles.nav, className)}>
      {currentPage > 1 &&
        renderControl(
          "prev",
          currentPage - 1,
          styles.arrowBtn,
          <ArrowRight2 size={18} color="currentColor" aria-hidden="true" />,
          "صفحه قبل"
        )}
      {items.map((item) =>
        typeof item === "string" ? (
          <span key={item} className={styles.ellipsis} aria-hidden="true">
            ...
          </span>
        ) : (
          renderControl(
            item,
            item,
            clsx(styles.pageBtn, item === currentPage && styles.active),
            item,
            undefined,
            item === currentPage ? "page" : undefined
          )
        )
      )}
      {currentPage < totalPages &&
        renderControl(
          "next",
          currentPage + 1,
          styles.arrowBtn,
          <ArrowLeft2 size={18} color="currentColor" aria-hidden="true" />,
          "صفحه بعد"
        )}
    </nav>
  );
}
