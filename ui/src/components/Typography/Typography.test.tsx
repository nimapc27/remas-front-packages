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

  it("renders Display, Headline XL, and Label XXS variants with proper tags", () => {
    render(
      <>
        <Typography variant="displayL">نمایش</Typography>
        <Typography variant="headlineXL">تیتر</Typography>
        <Typography variant="labelXXS">برچسب ریز</Typography>
      </>
    );
    expect(screen.getByText("نمایش").tagName).toBe("H1");
    expect(screen.getByText("نمایش")).toHaveClass("displayL");
    expect(screen.getByText("تیتر").tagName).toBe("H1");
    expect(screen.getByText("تیتر")).toHaveClass("headlineXL");
    expect(screen.getByText("برچسب ریز").tagName).toBe("SPAN");
    expect(screen.getByText("برچسب ریز")).toHaveClass("labelXXS");
  });
});
