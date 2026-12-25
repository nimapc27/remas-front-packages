import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Carousel, CarouselDots } from "./Carousel";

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

  it("renders CarouselDots, marks activeIndex, and triggers onSelect", () => {
    const onSelect = vi.fn();
    render(<CarouselDots count={3} activeIndex={1} onSelect={onSelect} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    expect(buttons[1]).toHaveAttribute("aria-current", "true");
    expect(buttons[0]).not.toHaveAttribute("aria-current");

    fireEvent.click(buttons[2]);
    expect(onSelect).toHaveBeenCalledWith(2, expect.any(Object));
  });

  it("returns null for CarouselDots when count <= 1", () => {
    const { container } = render(<CarouselDots count={1} activeIndex={0} />);
    expect(container.firstChild).toBeNull();
  });
});
