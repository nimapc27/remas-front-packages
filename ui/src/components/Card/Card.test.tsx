import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card } from "./Card";

describe("Card", () => {
  it("renders a single card container", () => {
    render(<Card variant="elevated">محتوا</Card>);
    const el = screen.getByText("محتوا");
    expect(el).toHaveClass("card", "elevated");
    expect(el.childElementCount).toBe(0);
  });
});
