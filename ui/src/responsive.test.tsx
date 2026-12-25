import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  BREAKPOINTS,
  MEDIA_QUERIES,
  mediaBetween,
  mediaDown,
  mediaUp,
  useIsMobile,
  useMediaQuery,
} from "./responsive";

describe("responsive helpers", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("exposes breakpoint constants and media query builders", () => {
    expect(BREAKPOINTS.md).toBe(768);
    expect(mediaDown("md")).toBe("(max-width: 768px)");
    expect(mediaUp("md")).toBe("(min-width: 769px)");
    expect(mediaBetween("md", "lg")).toBe(
      "(min-width: 769px) and (max-width: 992px)"
    );
    expect(MEDIA_QUERIES.mobile).toBe("(max-width: 768px)");
  });

  it("tracks matchMedia changes in useMediaQuery and useIsMobile", () => {
    let matches = true;
    const listeners = new Set<() => void>();

    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: (
        _event: string,
        cb: EventListenerOrEventListenerObject
      ) => {
        if (typeof cb === "function") listeners.add(cb as () => void);
      },
      removeEventListener: (
        _event: string,
        cb: EventListenerOrEventListenerObject
      ) => {
        if (typeof cb === "function") listeners.delete(cb as () => void);
      },
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);

    act(() => {
      matches = false;
      for (const listener of listeners) listener();
    });
    expect(result.current).toBe(false);

    const custom = renderHook(() => useMediaQuery("(max-width: 576px)"));
    expect(custom.result.current).toBe(false);
  });
});
