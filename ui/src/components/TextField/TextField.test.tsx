import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TextField } from "./TextField";

describe("TextField", () => {
  it("associates label and helper text with input", () => {
    render(
      <TextField
        label="شماره موبایل"
        placeholder="0912..."
        helperText="کد تأیید ارسال می‌شود."
      />
    );
    const input = screen.getByLabelText("شماره موبایل");
    expect(input).toHaveAttribute("aria-describedby");
    expect(screen.getByText("کد تأیید ارسال می‌شود.")).toBeInTheDocument();
  });

  it("shows error state with aria-invalid", () => {
    render(<TextField label="نام" error="نام الزامی است" />);
    const input = screen.getByLabelText("نام");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("نام الزامی است")).toHaveClass("errorText");
  });
});
