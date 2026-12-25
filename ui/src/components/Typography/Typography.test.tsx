import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Typography } from "./Typography";

describe("Typography", () => {
  it("maps variant to semantic tag by default", () => {
    render(<Typography variant="headlineL">عنوان</Typography>);
    const heading = screen.getByRole("heading", { level: 1, name: "عنوان" });
    expect(heading).toHaveClass("typography", "headlineL", "normal");
  });

  it("supports custom `as` element, tone, and truncate", () => {
    render(
      <Typography as="label" variant="labelS" tone="cta" truncate>
        برچسب
      </Typography>
    );
    const el = screen.getByText("برچسب");
    expect(el.tagName).toBe("LABEL");
    expect(el).toHaveClass("labelS", "cta", "truncate");
  });
});
