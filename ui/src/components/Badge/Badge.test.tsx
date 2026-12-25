import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("caps count at max+", () => {
    render(<Badge count={120} max={99} variant="error" />);
    expect(screen.getByText("99+")).toHaveClass("badge", "error");
  });

  it("renders dot without content", () => {
    const { container } = render(<Badge dot variant="success" />);
    const el = container.firstElementChild;
    expect(el).toHaveClass("badge", "dot", "success");
    expect(el?.textContent).toBe("");
    expect(el).toHaveAttribute("aria-hidden", "true");
  });
});
