import { clsx } from "clsx";
import styles from "./Riskometer.module.css";

const RISK_CONFIG = {
  zero: { value: 0, label: "بدون ریسک" },
  low: { value: 33, label: "ریسک کم" },
  mid: { value: 66, label: "دارای ریسک" },
  high: { value: 100, label: "ریسک بالا" },
} as const;

export type RiskLevel = keyof typeof RISK_CONFIG;
export const RISK_LEVELS = Object.keys(RISK_CONFIG) as RiskLevel[];

function resolveRiskLevel(value: number): RiskLevel {
  if (value < 25) return "zero";
  if (value < 50) return "low";
  if (value < 75) return "mid";
  return "high";
}

export interface RiskometerProps {
  risk?: RiskLevel;
  value?: number;
  label?: string;
  lowLabel?: string;
  highLabel?: string;
  className?: string;
}

export function Riskometer({
  risk,
  value,
  label,
  lowLabel,
  highLabel,
  className,
}: RiskometerProps) {
  const clamped =
    value !== undefined
      ? Math.min(100, Math.max(0, value))
      : RISK_CONFIG[risk ?? "zero"].value;
  const level = risk ?? resolveRiskLevel(clamped);
  const activeLabel = label ?? RISK_CONFIG[level].label;

  return (
    <div className={clsx(styles.meter, className)}>
      <meter min={0} max={100} value={clamped} className={styles.srOnly} />
      <div className={styles.badgeRow}>
        <span className={clsx(styles.badge, styles[level])}>{activeLabel}</span>
      </div>
      <div className={styles.track} aria-hidden="true">
        {RISK_LEVELS.map((segment) => (
          <span key={segment} className={styles[segment]} />
        ))}
      </div>
      {(lowLabel !== undefined || highLabel !== undefined) && (
        <div className={styles.labels}>
          <span>{lowLabel}</span>
          <span>{highLabel}</span>
        </div>
      )}
    </div>
  );
}
