import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import styles from "./Banner.module.css";

const bannerVariants = cva(styles.banner, {
  variants: {
    variant: {
      primary: "",
      secondary: styles.secondary,
      light: styles.light,
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export interface BannerProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof bannerVariants> {}

export function Banner({ variant, className, ...rest }: BannerProps) {
  return <div className={bannerVariants({ variant, className })} {...rest} />;
}
