import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";
import type { HTMLAttributes, MouseEvent } from "react";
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

const dotsContainerVariants = cva(styles.dots, {
  variants: {
    tone: {
      primary: "",
      overlay: styles.dotsOverlay,
    },
  },
  defaultVariants: {
    tone: "primary",
  },
});

const dotVariants = cva(styles.dot, {
  variants: {
    size: {
      sm: styles.dotSm,
      md: "",
    },
    tone: {
      primary: "",
      overlay: styles.dotOverlay,
    },
    active: {
      true: styles.dotActive,
      false: "",
    },
  },
  compoundVariants: [
    { active: true, size: "sm", class: styles.dotSmActive },
    { active: true, tone: "overlay", class: styles.dotOverlayActive },
  ],
  defaultVariants: {
    size: "md",
    tone: "primary",
    active: false,
  },
});

export interface CarouselDotsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect">,
    Omit<VariantProps<typeof dotVariants>, "active"> {
  count: number;
  activeIndex: number;
  onSelect?: (index: number, event: MouseEvent<HTMLButtonElement>) => void;
  getItemLabel?: (index: number) => string;
}

export function CarouselDots({
  count,
  activeIndex,
  onSelect,
  size = "md",
  tone = "primary",
  getItemLabel = (index) => `اسلاید ${index + 1}`,
  className,
  ...rest
}: CarouselDotsProps) {
  if (count <= 1) return null;

  return (
    <div className={clsx(dotsContainerVariants({ tone }), className)} {...rest}>
      {Array.from({ length: count }, (_, idx) => {
        const isActive = activeIndex === idx;
        return (
          <button
            // biome-ignore lint/suspicious/noArrayIndexKey: dots are strictly positional slide indicators
            key={idx}
            type="button"
            aria-label={getItemLabel(idx)}
            aria-current={isActive ? "true" : undefined}
            className={dotVariants({ size, tone, active: isActive })}
            onClick={(e) => onSelect?.(idx, e)}
          />
        );
      })}
    </div>
  );
}
