import { cva, type VariantProps } from "class-variance-authority";
import type { ElementType, HTMLAttributes } from "react";
import styles from "./Typography.module.css";

const typographyVariants = cva(styles.typography, {
  variants: {
    variant: {
      displayL: styles.displayL,
      displayM: styles.displayM,
      displayS: styles.displayS,
      headlineXL: styles.headlineXL,
      headlineL: styles.headlineL,
      headlineM: styles.headlineM,
      headlineS: styles.headlineS,
      titleXL: styles.titleXL,
      titleL: styles.titleL,
      titleM: styles.titleM,
      titleS: styles.titleS,
      titleXS: styles.titleXS,
      bodyXXXL: styles.bodyXXXL,
      bodyXXL: styles.bodyXXL,
      bodyXL: styles.bodyXL,
      bodyL: styles.bodyL,
      bodyM: styles.bodyM,
      bodyS: styles.bodyS,
      bodyXS: styles.bodyXS,
      labelL: styles.labelL,
      labelM: styles.labelM,
      labelS: styles.labelS,
      labelXS: styles.labelXS,
      labelXXS: styles.labelXXS,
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
  displayL: "h1",
  displayM: "h1",
  displayS: "h1",
  headlineXL: "h1",
  headlineL: "h1",
  headlineM: "h2",
  headlineS: "h2",
  titleXL: "h3",
  titleL: "h3",
  titleM: "h4",
  titleS: "h4",
  titleXS: "h4",
  bodyXXXL: "p",
  bodyXXL: "p",
  bodyXL: "p",
  bodyL: "p",
  bodyM: "p",
  bodyS: "p",
  bodyXS: "p",
  labelL: "span",
  labelM: "span",
  labelS: "span",
  labelXS: "span",
  labelXXS: "span",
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
