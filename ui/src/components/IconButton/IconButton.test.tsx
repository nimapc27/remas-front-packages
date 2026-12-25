import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IconButton } from "./IconButton";

describe("IconButton", () => {
  it("renders a single iconOnly button with required aria-label", () => {
    render(<IconButton aria-label="بستن">×</IconButton>);
    const btn = screen.getByRole("button", { name: "بستن" });
    expect(btn).toHaveClass("button", "iconOnly");
    expect(btn.childElementCount).toBe(0);
  });
});
