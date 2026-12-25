import { clsx } from "clsx";
import styles from "./Stepper.module.css";

export interface StepItem {
  id: string;
  label: string;
}

export interface StepperProps {
  steps: StepItem[];
  current: number;
  className?: string;
}

export function Stepper({ steps, current, className }: StepperProps) {
  return (
    <ol className={clsx(styles.list, className)}>
      {steps.map((step, index) => {
        const isDone = index < current;
        const isActive = index === current;
        return (
          <li
            key={step.id}
            aria-current={isActive ? "step" : undefined}
            className={clsx(
              styles.step,
              isDone && styles.done,
              isActive && styles.active
            )}>
            <span className={styles.dot}>{index + 1}</span>
            {step.label}
          </li>
        );
      })}
    </ol>
  );
}
