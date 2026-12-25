import { clsx } from "clsx";
import { type ReactNode, useEffect, useRef } from "react";
import styles from "./Modal.module.css";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  variant?: "dialog" | "sheet";
  children: ReactNode;
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  variant = "dialog",
  children,
  className,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    } else if (!open && dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={onClose}
      className={clsx(
        styles.dialog,
        variant === "sheet" && styles.sheet,
        className
      )}>
      {title && (
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button
            type="button"
            className={styles.close}
            aria-label="بستن"
            onClick={onClose}>
            ×
          </button>
        </header>
      )}
      <div className={styles.body}>{children}</div>
    </dialog>
  );
}
