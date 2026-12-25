import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Carousel } from "./Carousel";

describe("Carousel", () => {
  it("renders scroll-snap carousel region", () => {
    render(
      <Carousel aria-label="محصولات">
        <div>اسلاید ۱</div>
        <div>اسلاید ۲</div>
      </Carousel>
    );
    expect(screen.getByRole("region", { name: "محصولات" })).toHaveAttribute(
      "aria-roledescription",
      "carousel"
    );
  });
});
