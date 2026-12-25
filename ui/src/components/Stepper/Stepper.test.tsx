import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Stepper } from "./Stepper";

describe("Stepper", () => {
  it("marks current step with aria-current=step", () => {
    render(
      <Stepper
        current={1}
        steps={[
          { id: "1", label: "سبد خرید" },
          { id: "2", label: "آدرس" },
          { id: "3", label: "پرداخت" },
        ]}
      />
    );
    expect(screen.getByText("آدرس")).toHaveAttribute("aria-current", "step");
  });
});
