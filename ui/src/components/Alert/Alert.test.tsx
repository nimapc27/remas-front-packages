import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Alert } from "./Alert";

describe("Alert", () => {
  it("renders alert role with title and message", () => {
    render(
      <Alert variant="success" title="موفق">
        سفارش ثبت شد.
      </Alert>
    );
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass("alert", "success");
    expect(screen.getByText("موفق")).toBeInTheDocument();
    expect(screen.getByText("سفارش ثبت شد.")).toBeInTheDocument();
  });

  it("calls onClose when close button clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Alert variant="error" onClose={onClose}>
        خطا
      </Alert>
    );
    await user.click(screen.getByRole("button", { name: "بستن اعلان" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
