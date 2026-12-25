import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { InfoBar } from "./InfoBar";

describe("InfoBar", () => {
  it("renders status role with size, project, and color classes", () => {
    render(
      <InfoBar
        size="lg"
        project="meltedGold"
        color="lightGreen"
        title="محصول قابل سفارش"
        prefix="توجه:">
        سبد خرید شما دارای اعتبار است.
      </InfoBar>
    );
    const bar = screen.getByRole("status");
    expect(bar).toHaveClass("infoBar", "lg", "meltedGold", "lightGreen");
    expect(screen.getByText("محصول قابل سفارش")).toBeInTheDocument();
    expect(screen.getByText("توجه:")).toBeInTheDocument();
    expect(
      screen.getByText("سبد خرید شما دارای اعتبار است.")
    ).toBeInTheDocument();
  });

  it("calls onClose when close button clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <InfoBar color="gold" onClose={onClose}>
        پیام اطلاع‌رسانی
      </InfoBar>
    );
    await user.click(screen.getByRole("button", { name: "بستن" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
