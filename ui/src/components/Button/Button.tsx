import { cva, type VariantProps } from "class-variance-authority";
import type {
  AnchorHTMLAttributes,
  ComponentPropsWithoutRef,
  ElementType,
  MouseEventHandler,
  ReactNode,
  Ref,
} from "react";
import styles from "./Button.module.css";

const buttonVariants = cva(styles.button, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      tertiary: styles.tertiary,
      outline: styles.outline,
      "p-outline": styles["p-outline"],
      "on-color": styles["on-color"],
      text: styles.text,
      success: styles.success,
      unsuccess: styles.unsuccess,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
      xl: styles.xl,
      "2xl": styles.xxl,
    },
    corner: {
      angle: styles.angle,
      round: styles.round,
    },
    fullWidth: {
      true: styles.fullWidth,
    },
    iconOnly: {
      true: styles.iconOnly,
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
    corner: "angle",
  },
});

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "onClick">,
    ButtonVariantProps {
  href?: string;
  linkComponent?: ElementType;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
  rel?: AnchorHTMLAttributes<HTMLAnchorElement>["rel"];
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onClick?: MouseEventHandler<HTMLElement>;
  ref?: Ref<HTMLElement>;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  corner = "angle",
  fullWidth,
  iconOnly,
  leftIcon,
  rightIcon,
  href,
  linkComponent,
  type = "button",
  disabled,
  ref,
  ...rest
}: ButtonProps) {
  const classes = buttonVariants({
    variant,
    size,
    corner,
    fullWidth,
    iconOnly,
    className,
  });

  if (href !== undefined) {
    const LinkComponent = linkComponent ?? "a";
    return (
      <LinkComponent
        ref={ref}
        href={href}
        className={classes}
        aria-disabled={disabled || undefined}
        {...rest}>
        {rightIcon}
        {children}
        {leftIcon}
      </LinkComponent>
    );
  }

  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      className={classes}
      {...rest}>
      {rightIcon}
      {children}
      {leftIcon}
    </button>
  );
}
