import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Riskometer } from "./Riskometer";

describe("Riskometer", () => {
  it("renders native meter element and clamps value", () => {
    const { container } = render(<Riskometer value={140} />);
    const meter = container.querySelector("meter");
    expect(meter).toHaveValue(100);
    expect(screen.getByText("ریسک بالا")).toBeInTheDocument();
  });

  it("renders 4 segments and default Persian badge for each risk level", () => {
    const cases = [
      ["zero", "بدون ریسک"],
      ["low", "ریسک کم"],
      ["mid", "دارای ریسک"],
      ["high", "ریسک بالا"],
    ] as const;

    for (const [risk, expectedLabel] of cases) {
      const { container, unmount } = render(<Riskometer risk={risk} />);
      expect(screen.getByText(expectedLabel)).toHaveClass("badge", risk);
      expect(container.querySelector(".track")?.children).toHaveLength(4);
      unmount();
    }
  });
});
