import { cva, type VariantProps } from "class-variance-authority";
import type { ElementType, HTMLAttributes } from "react";
import styles from "./Typography.module.css";

const typographyVariants = cva(styles.typography, {
  variants: {
    variant: {
      headlineL: styles.headlineL,
      headlineM: styles.headlineM,
      titleL: styles.titleL,
      titleM: styles.titleM,
      bodyL: styles.bodyL,
      bodyM: styles.bodyM,
      labelL: styles.labelL,
      labelM: styles.labelM,
      labelS: styles.labelS,
    },
    tone: {
      strong: styles.strong,
      normal: styles.normal,
      soft: styles.soft,
      cta: styles.cta,
      onColor: styles.onColor,
      success: styles.success,
      error: styles.error,
      disable: styles.disable,
    },
    truncate: {
      true: styles.truncate,
    },
  },
  defaultVariants: {
    variant: "bodyM",
    tone: "normal",
  },
});

type Variant = NonNullable<VariantProps<typeof typographyVariants>["variant"]>;

const DEFAULT_TAGS: Record<Variant, ElementType> = {
  headlineL: "h1",
  headlineM: "h2",
  titleL: "h3",
  titleM: "h4",
  bodyL: "p",
  bodyM: "p",
  labelL: "span",
  labelM: "span",
  labelS: "span",
};

export interface TypographyProps
  extends HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: ElementType;
}

export function Typography({
  as,
  variant = "bodyM",
  tone = "normal",
  truncate,
  className,
  ...rest
}: TypographyProps) {
  const Component = as ?? DEFAULT_TAGS[variant ?? "bodyM"];
  return (
    <Component
      className={typographyVariants({ variant, tone, truncate, className })}
      {...rest}
    />
  );
}
