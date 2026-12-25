import { clsx } from "clsx";
import type { HTMLAttributes } from "react";
import styles from "./Carousel.module.css";

export interface CarouselProps extends HTMLAttributes<HTMLDivElement> {}

export function Carousel({ className, ...rest }: CarouselProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: carousel requires explicit region role for aria-roledescription
    <div
      role="region"
      aria-roledescription="carousel"
      className={clsx(styles.track, className)}
      {...rest}
    />
  );
}
