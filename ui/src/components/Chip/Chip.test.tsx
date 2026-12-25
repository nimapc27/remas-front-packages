import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Chip } from "./Chip";

describe("Chip", () => {
  it("renders selected state with aria-pressed", () => {
    render(<Chip selected>طلا ۱۸ عیار</Chip>);
    const chip = screen.getByRole("button", { name: "طلا ۱۸ عیار" });
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(chip).toHaveClass("chip", "selected");
    expect(chip.childElementCount).toBe(0);
  });

  it("renders filled lg selected variant", () => {
    render(
      <Chip variant="filled" size="lg" selected>
        ۴۰ تا ۷۰ گرم
      </Chip>
    );
    const chip = screen.getByRole("button", { name: "۴۰ تا ۷۰ گرم" });
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(chip).toHaveClass("chip", "filled", "lg", "selected");
  });

  it("renders secondary lg selected variant", () => {
    render(
      <Chip variant="secondary" size="lg" selected>
        همه محصولات
      </Chip>
    );
    const chip = screen.getByRole("button", { name: "همه محصولات" });
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(chip).toHaveClass("chip", "secondary", "lg", "selected");
  });

  it("handles click", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Chip onClick={onClick}>دستبند</Chip>);
    await user.click(screen.getByRole("button", { name: "دستبند" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
