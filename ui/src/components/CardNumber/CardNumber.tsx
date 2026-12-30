import { Copy } from "@remas/icons";
import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { Button } from "../Button";
import styles from "./CardNumber.module.css";

const cardNumberVariants = cva(styles.card, {
  variants: {
    variant: {
      debt: "",
      gettingPaid: "",
      canceled: styles.canceled,
    },
    copied: {
      false: "",
      true: "",
    },
  },
  compoundVariants: [
    { variant: "debt", copied: false, className: styles.elevated },
    { variant: "debt", copied: true, className: styles.bordered },
    { variant: "gettingPaid", className: styles.bordered },
    { variant: "canceled", className: styles.elevated },
  ],
  defaultVariants: {
    variant: "debt",
    copied: false,
  },
});

export interface CardNumberThumbnail {
  id?: string;
  src: string;
  alt?: string;
}

export interface CardNumberProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onCopy">,
    VariantProps<typeof cardNumberVariants> {
  accountNumber: string;
  ownerName: ReactNode;
  secondaryOwnerInfo?: ReactNode;
  bankLogo?: ReactNode;
  amountLabel?: ReactNode;
  amount?: ReactNode;
  unit?: ReactNode;
  actionLabel?: ReactNode;
  onAction?: MouseEventHandler<HTMLElement>;
  onCopy?: MouseEventHandler<HTMLButtonElement>;
  copyAriaLabel?: string;
  onMenuClick?: MouseEventHandler<HTMLButtonElement>;
  menuAriaLabel?: string;
  canceledTitle?: ReactNode;
  canceledNote?: ReactNode;
  thumbnails?: CardNumberThumbnail[];
}

/**
 * Bank card / IBAN payment card matching Figma `Melted Gold / Card Number`.
 */
export function CardNumber({
  variant = "debt",
  copied = false,
  accountNumber,
  ownerName,
  secondaryOwnerInfo,
  bankLogo,
  amountLabel = "مبلغ واریز به حساب اول:",
  amount,
  unit = "ریال",
  actionLabel = "ثبت رسید",
  onAction,
  onCopy,
  copyAriaLabel = "کپی شماره حساب",
  onMenuClick,
  menuAriaLabel = "گزینه‌های بیشتر",
  canceledTitle = "لغو شده",
  canceledNote = "لطفا مبلغی به این حساب واریز نشود",
  thumbnails,
  className,
  ...rest
}: CardNumberProps) {
  const isCanceled = variant === "canceled";
  const isGettingPaid = variant === "gettingPaid";

  return (
    <div
      className={cardNumberVariants({ variant, copied, className })}
      {...rest}>
      <div className={styles.header}>
        <div className={styles.accountInfo}>
          <div className={styles.numberRow}>
            {bankLogo ? (
              <span className={styles.bankLogo}>{bankLogo}</span>
            ) : null}
            <span className={styles.number}>{accountNumber}</span>
          </div>
          <div className={styles.ownerRow}>
            <span>{ownerName}</span>
            {secondaryOwnerInfo ? (
              <>
                <span className={styles.ownerDivider} aria-hidden="true" />
                <span>{secondaryOwnerInfo}</span>
              </>
            ) : null}
          </div>
        </div>
        {isGettingPaid ? (
          onMenuClick ? (
            <button
              type="button"
              className={styles.iconAction}
              aria-label={menuAriaLabel}
              onClick={onMenuClick}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                aria-hidden="true">
                <circle cx="12" cy="6" r="2" fill="currentColor" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <circle cx="12" cy="18" r="2" fill="currentColor" />
              </svg>
            </button>
          ) : null
        ) : (
          <button
            type="button"
            className={clsx(
              styles.iconAction,
              copied && styles.iconActionCopied
            )}
            aria-label={copyAriaLabel}
            disabled={isCanceled}
            onClick={onCopy}>
            <Copy size={24} aria-hidden="true" />
          </button>
        )}
      </div>

      <hr className={styles.divider} />

      {isGettingPaid ? (
        <div className={styles.gettingPaidFooter}>
          <span className={styles.amountLabel}>{amountLabel}</span>
          <span className={styles.amountValueGroup}>
            <span className={styles.amountValue}>{amount}</span>
            {unit ? <span className={styles.amountUnit}>{unit}</span> : null}
          </span>
        </div>
      ) : (
        <div className={styles.footer}>
          {isCanceled ? (
            <div className={styles.amountBlock}>
              <span className={styles.canceledTitle}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                {canceledTitle}
              </span>
              <span className={styles.canceledNote}>{canceledNote}</span>
            </div>
          ) : (
            <div className={styles.amountBlock}>
              <span className={styles.amountLabel}>{amountLabel}</span>
              <span className={styles.amountValueGroup}>
                <span className={styles.amountValue}>{amount}</span>
                {unit ? (
                  <span className={styles.amountUnit}>{unit}</span>
                ) : null}
              </span>
            </div>
          )}

          <Button
            variant="primary"
            size="sm"
            corner="round"
            disabled={isCanceled}
            onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}

      {thumbnails && thumbnails.length > 0 ? (
        <div className={styles.thumbnails}>
          {thumbnails.map((thumb) => (
            <img
              key={thumb.id ?? `${thumb.src}-${thumb.alt ?? ""}`}
              src={thumb.src}
              alt={thumb.alt ?? ""}
              className={styles.thumbnail}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
