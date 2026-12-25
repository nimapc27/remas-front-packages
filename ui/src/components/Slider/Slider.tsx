import { clsx } from "clsx";
import type { InputHTMLAttributes } from "react";
import styles from "./Slider.module.css";

export interface SliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {}

export function Slider({ className, ...rest }: SliderProps) {
  return (
    <input type="range" className={clsx(styles.slider, className)} {...rest} />
  );
}
