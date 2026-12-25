import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProgressBar } from "./ProgressBar";

describe("ProgressBar", () => {
  it("renders single progressbar element and clamps value", () => {
    render(<ProgressBar value={150} max={100} aria-label="پیشرفت" />);
    const bar = screen.getByRole("progressbar", { name: "پیشرفت" });
    expect(bar).toHaveAttribute("aria-valuenow", "100");
    expect(bar.style.getPropertyValue("--rm-progress")).toBe("100%");
    expect(bar.childElementCount).toBe(0);
  });
});
