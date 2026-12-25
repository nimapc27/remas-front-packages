import { useCallback, useSyncExternalStore } from "react";

export const BREAKPOINTS = {
  xs: 480,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1440,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

export const MEDIA_QUERIES = {
  mobile: "(max-width: 768px)",
  tablet: "(min-width: 769px) and (max-width: 992px)",
  desktop: "(min-width: 993px)",
} as const;

export function mediaDown(bp: Breakpoint): string {
  return `(max-width: ${BREAKPOINTS[bp]}px)`;
}

export function mediaUp(bp: Breakpoint): string {
  return `(min-width: ${BREAKPOINTS[bp] + 1}px)`;
}

export function mediaBetween(min: Breakpoint, max: Breakpoint): string {
  return `(min-width: ${BREAKPOINTS[min] + 1}px) and (max-width: ${BREAKPOINTS[max]}px)`;
}

/** SSR-safe media query hook; returns `defaultValue` during SSR. */
export function useMediaQuery(query: string, defaultValue = false): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined" || !window.matchMedia) {
        return () => {};
      }
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return defaultValue;
    }
    return window.matchMedia(query).matches;
  }, [query, defaultValue]);

  const getServerSnapshot = useCallback(() => defaultValue, [defaultValue]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useIsMobile(defaultValue = false): boolean {
  return useMediaQuery(MEDIA_QUERIES.mobile, defaultValue);
}

export function useIsDesktop(defaultValue = false): boolean {
  return useMediaQuery(MEDIA_QUERIES.desktop, defaultValue);
}
